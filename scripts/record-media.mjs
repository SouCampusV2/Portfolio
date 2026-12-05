#!/usr/bin/env node
/**
 * Records the project videos and screenshots in public/projects/ the same way
 * every time. Rules and settings: docs/MEDIA.md.
 *
 *   node scripts/record-media.mjs list              what can be recorded
 *   node scripts/record-media.mjs soucampus         one video
 *   node scripts/record-media.mjs videos            every video
 *   node scripts/record-media.mjs shots             SouCampus screenshots
 *   node scripts/record-media.mjs all               everything
 *   add --best for the slow, smaller x264 preset
 *
 * How a video is made: the page is preloaded (every image loaded, lazy images
 * forced, smooth scroll off), then time on the page is frozen. For every frame
 * the script moves the scroll position, advances the page clock by exactly
 * 1/60 s and takes a screenshot. ffmpeg joins the frames at a constant 60 fps.
 * So there are no dropped frames and no jumps when images load, whatever the
 * speed of the machine.
 */
import { chromium } from "playwright";
import { spawnSync } from "node:child_process";
import { mkdtemp, rm, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public", "projects");

const W = 1920;
const H = 1200;
const FPS = 60;
const FRAME_MS = 1000 / FPS;

/**
 * Videos. Steps:
 *   { hold: s }                       stand still
 *   { scroll: px | "end", secs: s }   scroll to a position (ease in and out)
 *   { scrollTo: "css selector", secs: s, offset?: px }
 *   { goto: "url" }                   next page (preloaded, a hard cut)
 * `theme: "dark"` sets prefers-color-scheme and the site's own theme key.
 */
const VIDEOS = {
  soucampus: {
    file: "soucampus-hd",
    url: "https://soucampus.online/",
    theme: "dark",
    storage: { theme: "dark" },
    steps: [
      { hold: 1.2 },
      { scroll: 1100, secs: 5 },
      { hold: 1 },
      { scroll: 2300, secs: 5 },
      { hold: 1 },
      { goto: "https://soucampus.online/portfolio" },
      { hold: 2.5 },
      { scroll: 1400, secs: 6 },
      { hold: 1.5 },
    ],
  },
  minecraft: {
    file: "minecraft-hd",
    url: "https://soucampus.online/portfolio",
    theme: "dark",
    storage: { theme: "dark" },
    steps: [
      { hold: 3 },
      { scroll: 1300, secs: 6 },
      { hold: 1 },
      { scroll: 2800, secs: 6 },
      { hold: 1.5 },
    ],
  },
  crossdesk: {
    file: "crossdesk-hd",
    url: "https://crossdeskmatch.vercel.app/",
    theme: "dark",
    steps: [
      { hold: 3 },
      { scroll: 1200, secs: 6 },
      { hold: 1 },
      { scroll: 2400, secs: 6 },
      { hold: 1.5 },
    ],
  },
  proceedit: {
    file: "proceedit-hd",
    url: "https://proceedit.shop/",
    theme: "dark",
    steps: [
      { hold: 2 },
      { scroll: 1200, secs: 6 },
      { hold: 1 },
      { scroll: 2400, secs: 6 },
      { hold: 1.5 },
    ],
  },
};

/**
 * Screenshots for the SouCampus case study (16:10, the visible window).
 * `follow` opens the first link that matches the selector, so a listing or a
 * profile does not have to be named here.
 */
const SHOTS = {
  file: (name) => `soucampus-${name}`,
  theme: "dark",
  storage: { theme: "dark" },
  list: [
    { name: "home", url: "https://soucampus.online/" },
    { name: "portfolio", url: "https://soucampus.online/portfolio" },
    { name: "marketplace", url: "https://soucampus.online/marketplace" },
    { name: "listing", url: "https://soucampus.online/marketplace", follow: 'a[href^="/marketplace/"]' },
    { name: "profile", url: "https://soucampus.online/marketplace", follow: 'a[href^="/marketplace/"]', then: 'a[href^="/@"]' },
    { name: "wiki", url: "https://soucampus.online/wiki" },
    { name: "update", url: "https://soucampus.online/updates", follow: 'a[href^="/updates/"]' },
  ],
};

const args = process.argv.slice(2);
const best = args.includes("--best");
const what = args.find((a) => !a.startsWith("--")) ?? "list";

function ffmpeg(argv) {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...argv], { stdio: "inherit" });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${argv.join(" ")}`);
}

async function newPage(browser, { theme, storage }) {
  const context = await browser.newContext({
    viewport: { width: W, height: H },
    deviceScaleFactor: 1,
    colorScheme: theme === "dark" ? "dark" : "light",
    reducedMotion: "no-preference",
  });
  if (storage) {
    await context.addInitScript((entries) => {
      for (const [k, v] of Object.entries(entries)) localStorage.setItem(k, v);
    }, storage);
  }
  const page = await context.newPage();
  return { context, page };
}

/** Load a page and everything on it, then go back to the top. */
async function preload(page, url) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
  await page.addStyleTag({ content: "html,body{scroll-behavior:auto!important}" });
  await page.evaluate(async () => {
    for (const img of document.querySelectorAll("img[loading=lazy]")) img.loading = "eager";
    const step = Math.round(innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    await Promise.all(
      [...document.images].map((img) =>
        img.complete ? null : new Promise((r) => ((img.onload = r), (img.onerror = r))),
      ),
    );
    scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(800);
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

async function resolveTarget(page, step) {
  if (step.scrollTo) {
    return page.evaluate(
      ([sel, off]) => {
        const el = document.querySelector(sel);
        return el ? el.getBoundingClientRect().top + scrollY - off : scrollY;
      },
      [step.scrollTo, step.offset ?? 80],
    );
  }
  if (step.scroll === "end") return page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  return step.scroll;
}

async function recordVideo(browser, name) {
  const cfg = VIDEOS[name];
  const dir = await mkdtemp(path.join(tmpdir(), `rec-${name}-`));
  const { context, page } = await newPage(browser, cfg);
  // Fake timers: Date, setTimeout, requestAnimationFrame. Time still runs
  // normally until pauseAt, so the preload behaves like a real visit.
  await page.clock.install();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Animation.enable");
  let n = 0;
  let realMs = FRAME_MS * 3; // running average of the time one screenshot takes

  const shoot = async () => {
    const t0 = performance.now();
    await page.clock.runFor(FRAME_MS);
    const buf = await page.screenshot({ type: "png" });
    await writeFile(path.join(dir, `f${String(n++).padStart(5, "0")}.png`), buf);
    realMs = realMs * 0.9 + (performance.now() - t0) * 0.1;
    // CSS animations do not follow the fake clock; slow them to match it.
    if (n % 15 === 0) await cdp.send("Animation.setPlaybackRate", { playbackRate: Math.min(1, FRAME_MS / realMs) });
  };

  const start = async (url) => {
    await page.clock.resume();
    await preload(page, url);
    // Freeze a moment after the page's own "now" (not the machine's: the fake
    // clock lags behind it after a recorded part), so no timer jumps ahead.
    const pageNow = await page.evaluate(() => Date.now());
    await page.clock.pauseAt(pageNow + 200);
    await cdp.send("Animation.setPlaybackRate", { playbackRate: FRAME_MS / realMs });
  };

  await start(cfg.url);
  for (const step of cfg.steps) {
    if (step.goto) {
      await start(step.goto);
    } else if (step.hold) {
      for (let i = 0; i < Math.round(step.hold * FPS); i++) await shoot();
    } else {
      const from = await page.evaluate(() => scrollY);
      const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      const to = Math.max(0, Math.min(max, await resolveTarget(page, step)));
      const frames = Math.round(step.secs * FPS);
      for (let i = 1; i <= frames; i++) {
        const y = from + (to - from) * ease(i / frames);
        await page.evaluate((v) => scrollTo(0, v), y);
        await shoot();
      }
    }
    process.stdout.write(`  ${name}: ${n} frames\r`);
  }
  await context.close();

  const mp4 = path.join(OUT, `${cfg.file}.mp4`);
  ffmpeg([
    "-framerate", String(FPS), "-i", path.join(dir, "f%05d.png"),
    "-c:v", "libx264", "-preset", best ? "slow" : "veryfast", "-crf", "18",
    "-pix_fmt", "yuv420p", "-r", String(FPS), "-movflags", "+faststart", "-an", mp4,
  ]);
  ffmpeg(["-i", path.join(dir, "f00000.png"), "-c:v", "libwebp", "-quality", "92", path.join(OUT, `${cfg.file}-poster.webp`)]);
  await rm(dir, { recursive: true, force: true });
  console.log(`\n  ${name}: ${n} frames → public/projects/${cfg.file}.mp4 (${(n / FPS).toFixed(1)} s)`);
}

async function takeShots(browser) {
  const { context, page } = await newPage(browser, SHOTS);
  const dir = await mkdtemp(path.join(tmpdir(), "shots-"));
  for (const shot of SHOTS.list) {
    await preload(page, shot.url);
    for (const sel of [shot.follow, shot.then].filter(Boolean)) {
      const href = await page.getAttribute(sel, "href");
      if (!href) throw new Error(`${shot.name}: nothing matches ${sel}`);
      await preload(page, new URL(href, page.url()).href);
    }
    const png = path.join(dir, `${shot.name}.png`);
    await page.screenshot({ path: png, type: "png" });
    ffmpeg(["-i", png, "-c:v", "libwebp", "-quality", "92", path.join(OUT, `${SHOTS.file(shot.name)}.webp`)]);
    console.log(`  ${shot.name}: ${page.url()}`);
  }
  await context.close();
  await rm(dir, { recursive: true, force: true });
}

if (what === "list") {
  console.log(`videos: ${Object.keys(VIDEOS).join(", ")}\nshots:  ${SHOTS.list.map((s) => s.name).join(", ")}`);
  process.exit(0);
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--hide-scrollbars", "--force-color-profile=srgb"] });
try {
  const videos = what === "videos" || what === "all" ? Object.keys(VIDEOS) : VIDEOS[what] ? [what] : [];
  // One site being down must not stop the rest; its old file stays in place.
  for (const name of videos) {
    try {
      await recordVideo(browser, name);
    } catch (err) {
      console.error(`\n  ${name}: NOT recorded, the old file stays. ${err.message.split("\n")[0]}`);
      process.exitCode = 1;
    }
  }
  if (what === "shots" || what === "all") await takeShots(browser);
  if (!videos.length && what !== "shots" && what !== "all") {
    console.error(`Unknown target "${what}". Try: node scripts/record-media.mjs list`);
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
