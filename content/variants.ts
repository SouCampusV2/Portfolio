/**
 * The portfolio has three home pages with the same facts and a different
 * emphasis: what comes first, which projects lead, which details are open.
 *
 *   /    product & software engineering (the main page)
 *   /e   the main page under a short path
 *   /p   product ownership first
 *   /f   engineering first
 *
 * Numbers come from content/facts.ts and longer texts from content/site.ts,
 * so the pages never disagree on a fact. Job titles follow the same rule as
 * a CV: the headline names the function, and the official titles at
 * Proceedit are listed under it on every page.
 */
import { facts as f } from "./facts";
import { site, type Job, type Metric } from "./site";
import type { HomePath } from "./homes";

export type VariantId = "main" | "product" | "engineering";

export type SectionId =
  | "numbers"
  | "experience"
  | "projects"
  | "how"
  | "skills"
  | "stack"
  | "builds"
  | "about"
  | "outside"
  | "activity"
  | "recommendations";

/** How a project card reads on one page. Anything left out comes from site.projects. */
export type ProjectView = {
  slug: string;
  flagship?: boolean;
  line?: string;
  rows?: [string, string][];
};

export type Variant = {
  id: VariantId;
  path: HomePath;
  /** The role in the page title, social cards and the hero stamp. */
  role: string;
  description: string;
  hero: {
    title: string;
    subtitle: string;
    text: string;
    spec: [string, string][];
  };
  cvHref: string;
  metrics: Metric[];
  sections: SectionId[];
  titles: Partial<Record<SectionId, string>>;
  projects: ProjectView[];
  experience: Job[];
  how?: { title: string; text: string }[];
  skills?: { title: string; items: string[] }[];
  about: string[];
  contactText: string;
  /** Only the main page is listed for search engines. */
  index: boolean;
};

const p = f.proceedit;
const s = f.soucampus;
const location = "Tallinn, Estonia | EU Remote";

/* ---------- Shared pieces ---------- */

const proceeditPath = p.path.map((r) => r.role).join(" → ");

const proceeditProduct: Job = {
  role: "Associate Product Owner",
  org: "Proceedit (fintech startup)",
  period: p.period,
  summary: `AI market analytics, ${p.place}.`,
  path: `Official titles: ${proceeditPath}`,
  highlights: [
    `Owned the CMI mobile app (AI market analytics) on the product side, turning stakeholder and management requests into a prioritized backlog, and led front-end delivery with a team of ${p.team} developers and designers from first Figma screens to the App Store and Google Play in ${f.cmi.release}.`,
    `Ran quality from design to release: Figma UX reviews cut iterations per design from ${p.iterationsBefore} to ${p.iterationsAfter}, and I approved ${p.builds} builds through TestFlight and Google Play testing and handled about half of ${p.bugReports} bug reports from ${p.testers} internal and external testers.`,
    `Introduced weekly progress reports that cut the manager's reporting time on related projects by about ${p.reportingCut.replace("~", "")}, and created hiring test tasks and onboarding guides that cut new hires' ramp-up from ${p.rampBefore} to ${p.rampAfter.replace(" weeks", "")}.`,
    `Shaped the company's web platform: co-proposed a shared design system so existing features carried over without rebuilding, defined how product and affiliate pages should work, and made the site faster (desktop PageSpeed ${p.pageSpeedBefore} to ${p.pageSpeedAfter}, ${p.pageWeightCut} lighter pages).`,
  ],
};

const freelanceProduct: Job = {
  role: "Freelance Project Lead",
  org: "Self-employed",
  period: `${f.freelance.since} – Present`,
  summary: "Game maps and builds for clients worldwide. Every project is a small product.",
  highlights: [
    `Worked with ${f.freelance.clients} clients worldwide since ${f.freelance.since} and ran every project as a small product: defined the requirements, scope, budget and timeline with the client, then took it through my own flow from idea and concept to delivery and revisions.`,
    "Managed external stakeholders, including creator teams that publish on the official Minecraft Marketplace (Microsoft), partner studios behind MrBeast projects and server owners: agreed scope, deadlines and price in English and balanced their goals with mine.",
    "Acted as product owner for a regular client's marketplace store: advised what to build and how to present and price it, and helped set up his marketplace profile. He now sells mainly on my advice.",
  ],
};

const sayara: Job = {
  role: "Data Analyst",
  org: "Sayara International",
  period: "Apr 2023 – Oct 2023",
  summary: "Remote. Reports on narratives about the war in Ukraine, from media data.",
  highlights: ["Collected and organized media data in YouScan and Excel and turned it into reports."],
};

const soucampusBullets = {
  offer: "Defined the offer, roadmap and two revenue lines, custom orders and marketplace sales, then designed, built and launched the product on my own.",
  growth: `Reached ${s.visitors} visitors in the ${s.visitorsPeriod} with organic traffic only (SEO and AI-search optimization), turning them into ${s.orderClients} custom-order clients and ${s.mapSales} direct map sales without any paid ads.`,
  automation: "Removed manual work and opened the marketplace to other sellers: orders run through a Discord bot, and every uploaded map is checked automatically before it goes live.",
  quality: `Designed the brand and the whole interface; about ${s.tests.replace("~", "")} automated tests run on every push, PageSpeed ${s.pageSpeed.replace(" / ", " on desktop and ")} on mobile.`,
  stripe: "Stripe checkout is built; payments are not switched on yet.",
};

/* ---------- Project cards ---------- */

const cmiProduct: ProjectView = {
  slug: "cmi",
  flagship: true,
  line: "Continuous Market Insights: AI market analytics on a phone, made at Proceedit. I owned it on the product side and led the front-end delivery.",
  rows: [
    ["Role", "Associate Product Owner, front-end lead"],
    ["Team", `${p.team} developers and designers`],
    ["Scope", `${p.screens} screens, light and dark theme`],
    ["Reviews", `Iterations per design ${p.iterationsBefore} → ${p.iterationsAfter}`],
    ["Release", `${p.builds} builds approved; App Store and Google Play, ${f.cmi.release}`],
    ["Result", `${f.cmi.users} registered users`],
  ],
};

const soucampusMain: ProjectView = {
  slug: "soucampus",
  flagship: true,
  line: "My own marketplace and studio for game maps. I defined the offer and the roadmap, then designed, built and launched it alone.",
  rows: [
    ["Role", "Founder & Product Engineer"],
    ["Period", `${s.since} – present`],
    ["Business", "Two revenue lines: custom orders and marketplace sales"],
    ["Growth", `${s.visitors} visitors in 6 months, organic only, no ads`],
    ["Result", `${s.orderClients} custom-order clients, ${s.mapSales} direct map sales`],
    ["Quality", `${s.tests} automated tests on every push, PageSpeed ${s.pageSpeed}`],
    ["Payments", "Stripe checkout is built, not switched on yet"],
  ],
};

const hiringMain: ProjectView = {
  slug: "onboarding-automation",
  flagship: true,
  line: "My bachelor's thesis, built for Proceedit: I found the slow part of hiring and automated the path from the application email to the first working day.",
  rows: [
    ["Problem", "HR handled every candidate by hand across email, a shared sheet and Jira"],
    ["What I did", "Interviewed HR, mapped the process, chose the tool, built the workflow"],
    ["Result", `HR admin time per candidate ${f.hiring.before} → ${f.hiring.after} minutes (−${f.hiring.cut}) in testing`],
    ["Built with", "n8n, OpenAI, Google Workspace, Jira"],
  ],
};

const crossdeskMain: ProjectView = {
  slug: "crossdesk",
  flagship: true,
  rows: [
    ["My part", "Product ideas, design, front end, sign-in, onboarding, dashboard, company directory"],
    ["Event", "Vibe Sprint 2026 (Startup Garage), Sep 2026"],
    ["Team", "Three people"],
    ["Result", `Working MVP in ${f.crossdesk.days} days, ${f.crossdesk.place} in our category`],
    ["After", "IGNITER pre-accelerator; paused now"],
  ],
};

const soutoolsMain: ProjectView = {
  slug: "soutools",
  line: "I saw a gap in my own building tools and made a product for it: an add-on for the Axiom editor with ten tools.",
  rows: [
    ["Result", `A ${f.soutools.taskBefore} task takes ${f.soutools.taskAfter}; a full build ${f.soutools.buildAfter} instead of ${f.soutools.buildBefore}`],
    ["Users", `${f.soutools.builders} builders use it`],
    ["Next", "Launch and a paid version are planned; not on sale yet"],
  ],
};

const botcampusMain: ProjectView = {
  slug: "botcampus",
  line: "Part of SouCampus: a Discord bot that runs build orders from the first ticket to the client's review, so an order needs no manual work.",
  rows: [
    ["Flow", "Ticket → builder quotes → payment → delivery → review"],
    ["Result", `${f.botcampus.orders} orders handled through the bot`],
    ["Quality", `${f.botcampus.tests} automated tests; runs in Docker on my VPS`],
  ],
};

const websiteMain: ProjectView = {
  slug: "proceedit-website",
  line: "The company website on Shopify, made with the team: a shared design system with the new platform, product and affiliate page logic, and a faster site.",
  rows: [
    ["Role", "Co-author: design system idea, page logic, front end"],
    ["Result", `Desktop PageSpeed ${p.pageSpeedBefore} → ${p.pageSpeedAfter}, page weight −${p.pageWeightCut}`],
  ],
};

/* ---------- The three pages ---------- */

const main: Variant = {
  id: "main",
  path: "/",
  role: "Product & Software Engineer",
  description:
    "Product engineer with Product Owner experience at a fintech startup. Roadmaps, backlog and releases, design in Figma, front end and AI automation. Tallinn, EU Remote.",
  hero: {
    title: "Product & software engineer",
    subtitle: "I take products from idea to release: product decisions, design in Figma, front end and AI automation.",
    text: `Product Engineer with ${p.years} at a fintech startup as Associate Product Owner and a hands-on design and front-end background. Led front-end delivery of a ${p.screens} screen AI analytics app from Figma to the App Store and Google Play, and built and launched my own marketplace solo, growing it to ${s.visitors} organic visitors.`,
    spec: [
      ["Role", "Product & software engineer"],
      ["Based", location],
      ["Product", "Backlog, UX reviews, releases"],
      ["Build", "Figma, React, Next.js, AI"],
    ],
  },
  cvHref: "/Yevhenii_Stavytskyi_Product_Engineer_CV.pdf",
  metrics: [
    { label: "Mobile app", value: p.screens, context: `Screens in an AI analytics app on the App Store and Google Play, ${f.cmi.users} users`, href: "/projects/cmi" },
    { label: "UX reviews", value: `${p.iterationsBefore} → ${p.iterationsAfter}`, context: "Design iterations per screen after Figma reviews", href: "/projects/cmi" },
    { label: "Own product", value: s.visitors, context: "Organic visitors to my marketplace in 6 months, no paid ads", href: "/soucampus" },
    { label: "Clients", value: f.freelance.clients, context: `Freelance client projects since ${f.freelance.since}`, href: "#experience" },
    { label: "Automation", value: `${f.hiring.before} → ${f.hiring.after} min`, context: `HR admin time per candidate, −${f.hiring.cut}`, href: "/projects/onboarding-automation" },
    { label: "Quality", value: s.tests, context: `Automated tests on every push to my marketplace; PageSpeed ${s.pageSpeed}`, href: "/soucampus" },
  ],
  sections: ["numbers", "experience", "projects", "how", "skills", "about", "builds", "activity", "outside", "recommendations"],
  titles: { how: "How I work", skills: "Skills" },
  projects: [cmiProduct, soucampusMain, hiringMain, crossdeskMain, soutoolsMain, botcampusMain, websiteMain],
  experience: [
    {
      ...proceeditProduct,
      highlights: [
        ...proceeditProduct.highlights,
        `Designed and built about ${p.screensOwn.replace("~", "")} of the ${p.screens} screens myself, in light and dark themes, and trained about ${p.interns.replace("~", "")} interns with FlutterFlow docs and tutorials I wrote.`,
      ],
    },
    {
      role: "Founder & Product Engineer",
      org: "SouCampus Builds",
      period: `${s.since} – Present`,
      summary: "Marketplace and custom-build studio for game maps.",
      highlights: [soucampusBullets.offer, soucampusBullets.growth, soucampusBullets.automation, soucampusBullets.quality, soucampusBullets.stripe],
    },
    freelanceProduct,
    sayara,
  ],
  how: [
    { title: "A backlog from real requests", text: "At Proceedit I turned requests from stakeholders and management into one prioritized backlog, so the team always knew what came next and why." },
    { title: "Review before building", text: `Every design went through a UX review in Figma before development. Iterations per design went from ${p.iterationsBefore} to ${p.iterationsAfter}.` },
    { title: "Release through testing", text: `Builds went through TestFlight and Google Play testing first. I approved ${p.builds} of them and handled about half of ${p.bugReports} bug reports from ${p.testers} testers.` },
    { title: "Build it, then measure it", text: `On my own marketplace I design and build the feature myself, ${s.tests.replace("~", "about ")} tests run on every push, and after a release I check traffic, PageSpeed and SEO.` },
  ],
  skills: [
    {
      title: "Product",
      items: ["Roadmaps", "Product discovery", "User stories", "Backlog prioritization", "User testing", "MVP scoping", "Release planning", "Agile and Scrum", "Jira", "Confluence", "Google Analytics", "SQL", "SEO"],
    },
    {
      title: "Design",
      items: ["Figma", "Prototypes", "Design systems", "User flows", "Wireframes", "Onboarding and dashboards", "Mobile and responsive UI", "UI consistency reviews", "Accessibility", "Developer handoff"],
    },
    {
      title: "Engineering & AI",
      items: ["TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS", "Flutter", "FlutterFlow", "Supabase", "PostgreSQL", "Stripe", "REST APIs", "Vercel", "GitHub Actions", "Claude Code", "OpenAI API", "n8n", "AI agents"],
    },
  ],
  about: [
    "I like both halves of a product: deciding what to build, and building it.",
    `I started with freelance client work in ${f.freelance.since}: briefs, budgets, deadlines and revisions with clients from many countries. In 2025 I joined Proceedit, a fintech startup, and grew from developer to owning the product side and the front end of its mobile app. In 2026 I launched my own marketplace and studio, SouCampus.`,
    "Now I'm looking for a role where I own a product and help build it, in Tallinn or remote in the EU.",
  ],
  contactText: "Looking for someone who can own a product and build it? Email is the fastest way to reach me.",
  index: true,
};

const product: Variant = {
  id: "product",
  path: "/p",
  role: "Product Owner",
  description:
    "Product Owner with experience at a fintech startup: backlog, stakeholders, UX reviews and releases, with hands-on design and front-end skills. Tallinn, EU Remote.",
  hero: {
    title: "Product Owner",
    subtitle: "I turn stakeholder requests into a clear backlog and take the product from first Figma screens to release.",
    text: `Product Owner with ${p.years} at a fintech startup and hands-on design and front-end skills. Led front-end delivery of a ${p.screens} screen AI analytics app from Figma to the App Store and Google Play, cutting design iterations from ${p.iterationsBefore} to ${p.iterationsAfter} through UX reviews. Launched my own marketplace solo and delivered ${f.freelance.clients} freelance client projects.`,
    spec: [
      ["Role", "Product Owner"],
      ["Based", location],
      ["Delivery", "Backlog, stakeholders, releases"],
      ["Hands-on", "Figma, front end, AI automation"],
    ],
  },
  cvHref: "/Yevhenii_Stavytskyi_Product_Owner_CV.pdf",
  metrics: [
    { label: "Mobile app", value: p.screens, context: `Screens in an AI analytics app on the App Store and Google Play, ${f.cmi.users} users`, href: "/projects/cmi" },
    { label: "UX reviews", value: `${p.iterationsBefore} → ${p.iterationsAfter}`, context: "Design iterations per screen after Figma reviews", href: "/projects/cmi" },
    { label: "Onboarding", value: `${p.rampBefore.replace(" weeks", "")} → ${p.rampAfter.replace(" weeks", "")}`, context: "Weeks until new hires work on their own, after the test tasks and guides I made", href: "#experience" },
    { label: "Own product", value: s.visitors, context: "Organic visitors to my marketplace in 6 months, no paid ads", href: "/soucampus" },
    { label: "Clients", value: f.freelance.clients, context: `Freelance client projects since ${f.freelance.since}`, href: "#experience" },
    { label: "Automation", value: `${f.hiring.before} → ${f.hiring.after} min`, context: `HR admin time per candidate, −${f.hiring.cut}`, href: "/projects/onboarding-automation" },
  ],
  sections: ["numbers", "experience", "projects", "how", "skills", "about", "outside", "recommendations"],
  titles: { how: "How I work", skills: "Skills" },
  projects: [
    cmiProduct,
    {
      ...soucampusMain,
      rows: [
        ["Role", "Founder & Product Owner"],
        ["Period", `${s.since} – present`],
        ["Business", "Two revenue lines: custom orders and marketplace sales"],
        ["Growth", `${s.visitors} visitors in 6 months, organic only, no ads`],
        ["Result", `${s.orderClients} custom-order clients, ${s.mapSales} direct map sales`],
        ["Payments", "Stripe checkout is built, not switched on yet"],
      ],
    },
    hiringMain,
    crossdeskMain,
    soutoolsMain,
    websiteMain,
    botcampusMain,
  ],
  experience: [
    proceeditProduct,
    {
      role: "Founder & Product Owner",
      org: "SouCampus Builds",
      period: `${s.since} – Present`,
      summary: "Marketplace and custom-build studio for game maps.",
      highlights: [
        "Defined the offer, roadmap and two revenue lines, custom orders and marketplace sales, then launched and grew a marketplace and studio for Minecraft maps on my own.",
        soucampusBullets.growth,
        soucampusBullets.automation,
        soucampusBullets.stripe,
      ],
    },
    freelanceProduct,
    sayara,
  ],
  how: [
    { title: "A backlog from real requests", text: "At Proceedit I turned requests from stakeholders and management into one prioritized backlog, so the team always knew what came next and why." },
    { title: "Review before building", text: `Every design went through a UX review in Figma before development. Iterations per design went from ${p.iterationsBefore} to ${p.iterationsAfter}.` },
    { title: "Release through testing", text: `Builds went through TestFlight and Google Play testing first. I approved ${p.builds} of them and handled about half of ${p.bugReports} bug reports from ${p.testers} testers.` },
    { title: "Make progress visible", text: `Weekly progress reports cut the manager's reporting time by about ${p.reportingCut.replace("~", "")}, and onboarding guides got new people working on their own in ${p.rampAfter} instead of ${p.rampBefore.replace(" weeks", "")}.` },
  ],
  skills: [
    {
      title: "Product & delivery",
      items: ["Roadmaps", "Product discovery", "User stories", "Backlog prioritization", "User testing", "MVP scoping", "Release planning", "Presenting outcomes", "Agile and Scrum", "Jira", "Confluence", "Google Analytics", "SQL", "SEO"],
    },
    {
      title: "UX & UI design",
      items: ["Figma", "Prototypes", "Design systems", "User flows", "Wireframes", "Onboarding and dashboards", "Mobile and responsive UI", "UI consistency reviews", "Accessibility", "Developer handoff", "UI QA"],
    },
    {
      title: "Technical & AI",
      items: ["Claude Code", "OpenAI API", "n8n", "AI agents", "AI-assisted prototyping", "TypeScript", "React", "Next.js", "Supabase", "REST APIs", "Git"],
    },
  ],
  about: [
    "I care about what gets built and why, and I stay close to the team until it ships.",
    `I started with freelance client work in ${f.freelance.since}: requirements, budgets, deadlines and revisions with clients from many countries. At Proceedit, a fintech startup, I owned the product side of its mobile app and worked every day with designers, developers, management and testers. In 2026 I launched my own marketplace, SouCampus.`,
    "Now I'm looking for a role where I own a product with a team: backlog, stakeholders and releases, in Tallinn or remote in the EU.",
  ],
  contactText: "Looking for a Product Owner? Email is the fastest way to reach me.",
  index: false,
};

const engineering: Variant = {
  id: "engineering",
  path: "/f",
  role: "Full-Stack Developer",
  description:
    "Full-stack developer: TypeScript, React, Next.js, Supabase and PostgreSQL in production, Flutter on mobile, learning Java and Spring Boot. Tallinn, EU Remote.",
  hero: {
    title: "Full-stack developer",
    subtitle: "I build web and mobile products end to end, from the database to the screen, and ship them.",
    text: `Developer with ${p.years} at a fintech startup, where I led the front end of a ${p.screens} screen mobile app from Figma to the App Store and Google Play. On my own I built and run a marketplace on Next.js, Supabase and Stripe: about ${s.tests.replace("~", "")} automated tests on every push, PageSpeed ${s.pageSpeed.replace(" / ", " on desktop and ")} on mobile.`,
    spec: [
      ["Role", "Full-stack developer"],
      ["Based", location],
      ["In production", "TypeScript, React, Next.js, PostgreSQL"],
      ["Learning", "Java, Spring Boot"],
    ],
  },
  // TODO(Yevhenii): replace with Yevhenii_Stavytskyi_Software_Engineer_CV.pdf once it exists.
  cvHref: "/CV_Yevhenii_Stavytskyi.pdf",
  metrics: [
    { label: "Tests", value: s.tests, context: "Automated tests in CI on every push to SouCampus", href: "/soucampus" },
    { label: "Speed", value: s.pageSpeed, context: "PageSpeed on SouCampus, desktop / mobile; SEO 100", href: "/soucampus" },
    { label: "Discord bot", value: f.botcampus.tests, context: "Automated tests in BotCampus, which runs orders in Docker on my VPS", href: "/projects/botcampus" },
    { label: "Mobile app", value: p.screensOwn, context: `Screens I built myself in Flutter, out of ${p.screens}; on both stores, ${f.cmi.users} users`, href: "/projects/cmi" },
    { label: "Hackathon", value: `${f.crossdesk.days} days`, context: "From idea to a working MVP in a team of three", href: "/projects/crossdesk" },
    { label: "Automation", value: `${f.hiring.before} → ${f.hiring.after} min`, context: "HR admin time per candidate with my n8n workflow", href: "/projects/onboarding-automation" },
  ],
  sections: ["numbers", "projects", "stack", "how", "experience", "activity", "builds", "about", "outside", "recommendations"],
  titles: { how: "How I build" },
  projects: [
    { slug: "soucampus", flagship: true },
    { slug: "cmi", flagship: true },
    { slug: "crossdesk", flagship: true },
    { slug: "botcampus" },
    { slug: "soucampus-scanner" },
    { slug: "onboarding-automation" },
    { slug: "soutools" },
    { slug: "proceedit-website" },
  ],
  experience: [
    {
      role: "Founder & Sole Engineer",
      org: "SouCampus Builds",
      period: `${s.since} – Present`,
      summary: "A marketplace and studio site for game maps, built alone from architecture to production.",
      highlights: [
        "Built the marketplace: categories, filters, ratings, collections, similar-map suggestions and a cart.",
        "Built the studio side: portfolio, client stories, custom orders, a wiki, changelog and support pages.",
        "Authentication and the database on Supabase (PostgreSQL), with row-level security deciding who reads each row.",
        `About ${s.tests.replace("~", "")} automated tests run in CI on every push; a security audit before the relaunch covered RLS policies, Stripe webhook signatures and file uploads.`,
        `Built BotCampus, the Discord bot that runs orders (${f.botcampus.tests} tests, Docker on a VPS), and a Java and Spring Boot service that scans every uploaded map (${f.scanner.tests} JUnit tests).`,
        `PageSpeed ${s.pageSpeed.replace(" / ", " on desktop and ")} on mobile, SEO ${s.seo}. Stripe checkout is built; payments are not switched on yet.`,
      ],
    },
    // The detailed entry with every position at Proceedit lives in site.ts.
    site.experience.find((job) => job.org === "Proceedit")!,
    {
      role: "Freelance Level Designer & Tool Developer",
      org: "Self-employed",
      period: `${f.freelance.since} – Present`,
      summary: `Maps and builds for ${f.freelance.clients} clients worldwide; first paid build in ${f.freelance.since}.`,
      highlights: [
        "Built for servers including Luckycraft, GuardiumMC, RamboMC, BreadBuilds and AstroSMP, and for studios behind MrBeast projects and Minecraft Marketplace partners.",
        `Built SouTools, an add-on with ${f.soutools.tools} building tools in Java: a ${f.soutools.taskBefore} task takes ${f.soutools.taskAfter}; ${f.soutools.builders} builders use it.`,
        "English has been my working language with clients since 2018.",
      ],
    },
    sayara,
  ],
  how: [
    { title: "Access rules in the database", text: "On SouCampus and Crossdesk the database itself decides who reads and changes each row (row-level security), not only the front end." },
    { title: "Tests on every push", text: `${s.tests.replace("~", "About ")} automated tests on SouCampus and ${f.botcampus.tests} on BotCampus run in GitHub Actions on every push.` },
    { title: "Fail closed", text: "If the file scanner is down, an upload is rejected rather than quietly let through. A double click in the bot cannot confirm a payment twice." },
    { title: "Measure after release", text: `I check PageSpeed and SEO after each release: ${s.pageSpeed} and SEO ${s.seo} on SouCampus.` },
  ],
  about: [
    "I got my first paid Minecraft build in 2018, and years of briefs, deadlines and revisions taught me to deliver what the client actually asked for.",
    "Since 2025 I do the same with software: I led the front end of a mobile app that shipped to both stores at Proceedit, and I build a marketplace with payments and database-level access control on my own.",
    "Now I'm looking for a developer role where I build and ship real products, in Tallinn or remote in the EU.",
  ],
  contactText: "Hiring a developer? Email is the fastest way to reach me.",
  index: false,
};

/** The main page under its own short path, for links given one by one. */
const mainCode: Variant = { ...main, path: "/e", index: false };

export const variants: Record<VariantId | "mainCode", Variant> = { main, mainCode, product, engineering };

export const sectionLabels: Record<SectionId, string> = {
  numbers: "Numbers",
  experience: "Experience",
  projects: "Projects",
  how: "How I work",
  skills: "Skills",
  stack: "Stack",
  builds: "Builds",
  about: "About",
  outside: "Outside",
  activity: "GitHub",
  recommendations: "Recommendations",
};

/** Header links for a page: its sections in order, plus Contact. */
export function navFor(v: Variant) {
  const home = v.path === "/" ? "/" : v.path;
  const shown = v.sections.filter((id) => !["numbers", "how", "outside", "recommendations"].includes(id));
  return [
    ...shown.map((id) => ({ label: sectionLabels[id], href: `${home}#${id}` })),
    { label: "Contact", href: `${home}#contact` },
  ];
}
