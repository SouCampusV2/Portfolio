/**
 * All site content lives here. Edit this file to change any text on the page;
 * components only read from it.
 *
 * Rules (from REDESIGN_BRIEF.md): facts only from section 3 of the brief. No
 * invented facts, numbers, clients, testimonials or links. Anything unknown is
 * marked `TODO` and is not rendered.
 */

export type Link = {
  label: string;
  href: string;
};

export type Metric = {
  label: string;
  value: string;
  context: string;
  /** Where the number is proven: a case study page or a project on this page. */
  href: string;
};

/**
 * Project media. Files live in public/projects/. Videos are 16:10 (1920x1200), play muted
 * and looped only while on screen and never autoplay for prefers-reduced-motion.
 */
export type ProjectMedia =
  | { kind: "video"; src: string; poster: string; alt: string }
  /** Still screenshots that crossfade. */
  | { kind: "slides"; images: { src: string; alt: string }[] }
  /** A chain of tools drawn with their icons, for a workflow without a UI. */
  | { kind: "flow"; steps: string[]; alt: string }
  /** A named list on drawing paper, until real screenshots exist. */
  | { kind: "list"; label: string; items: string[] };

export type Project = {
  /** Anchor on the home page: /#soucampus. */
  slug: string;
  title: string;
  /** Flagship projects get the large card; the rest are compact. */
  flagship?: boolean;
  /** One or two sentences under the title. */
  line: string;
  /** Label / value rows of the card: role, stack, how it was checked, result. */
  rows: [string, string][];
  /** Not shown on the card; the /tech-stack page collects them. */
  tags: string[];
  badge?: string;
  link?: Link;
  /** Further external links shown next to `link` (e.g. a second app store). */
  moreLinks?: Link[];
  /** Internal case study page, e.g. "/soucampus". */
  caseStudy?: string;
  media: ProjectMedia;
};

export type Role = {
  role: string;
  period: string;
  highlights: string[];
};

export type Job = {
  role: string;
  org: string;
  period: string;
  /** One line under the title. */
  summary: string;
  /** Small line under the summary, e.g. the official titles inside a company. */
  path?: string;
  /** For a company with several positions: one row per position, newest first. */
  roles?: Role[];
  /** Label above `highlights` when `roles` are present. */
  highlightsLabel?: string;
  highlights: string[];
  /** Not shown on the home page; the /tech-stack page collects them. */
  tech?: string[];
};

export type TechGroup = {
  category: string;
  items: string[];
};

export type Hobby = {
  name: string;
  /** Illustration used on the card until a real photo is added. */
  art: "volleyball" | "sport" | "walks" | "travel" | "minecraft" | "counter-strike";
  /** Optional photo (public/hobbies/…, portrait ~4:5). Replaces the illustration. */
  photo?: string;
};

export type CaseSection = {
  heading: string;
  body?: string[];
  bullets?: string[];
  /** Marks work that is planned, not shipped. */
  planned?: boolean;
};

/** Diagrams drawn in code; the map from id to component is in components/diagrams. */
export type DiagramId =
  | "onboarding-as-is"
  | "onboarding-n8n"
  | "onboarding-data-flow"
  | "botcampus-order-flow"
  | "botcampus-system"
  | "soutools-use"
  | "soutools-release"
  | "cmi-delivery"
  | "cmi-data-model"
  | "crossdesk-flow"
  | "crossdesk-directory";

/** A picture in a case study. Opens at full size on click. */
export type CaseFigure = { src: string; alt: string; caption: string; width: number; height: number };

/**
 * A case study at /projects/[slug]. Same order for every project (brief, section 5):
 * problem → my role → architecture → decisions → how I checked → what I'd do
 * differently → result.
 */
export type CaseStudy = {
  title: string;
  /** One or two sentences under the title; also the page description. */
  tagline: string;
  facts: { label: string; value: string }[];
  sections: {
    heading: string;
    body?: string[];
    bullets?: string[];
    /** Label / value pairs, e.g. decisions and the reason for each. */
    points?: { title: string; text: string }[];
    table?: { head: string[]; rows: string[][]; foot?: string[] };
    figures?: CaseFigure[];
    /** Diagrams drawn in code (components/diagrams), by id. */
    diagrams?: { id: DiagramId; caption: string }[];
  }[];
};

export type SkillLevel = {
  /** core = used a lot or right now; familiar = learned earlier or only touched. */
  level: "core" | "familiar";
  /** Shown as a tooltip on hover / focus / tap. */
  note: string;
};

export type Recommendation = {
  quote: string;
  name: string;
  title: string;
  company: string;
};

export type Language = {
  name: string;
  level: string;
};

// TODO: set the final domain once it is known. On Vercel the production URL is
// picked up automatically from VERCEL_PROJECT_PRODUCTION_URL.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const site = {
  name: "Yevhenii Stavytskyi",
  // The main page's role and line. Every home page has its own in content/variants.ts.
  title: "Product & Software Engineer",
  tagline:
    "Product engineer with Product Owner experience at a fintech startup. Roadmaps, backlog and releases, design in Figma, front end and AI automation. Tallinn, EU Remote.",
  location: "Tallinn, Estonia | EU Remote",
  avatar: "/portrait.webp",
  // The main CV (public/). Every home page names its own CV in content/variants.ts.
  cvHref: "/Yevhenii_Stavytskyi_Product_Engineer_CV.pdf",

  // Words in the bio that become links (first occurrence only).
  aboutLinks: {
    SouCampus: "https://soucampus.online/marketplace",
    Crossdesk: "https://crossdeskmatch.vercel.app/",
  } as Record<string, string>,

  about: [
    "I got my first paid Minecraft build in 2018, and years of briefs, deadlines and revisions taught me to deliver what the client actually asked for.",
    "Since 2025 I do the same with software: I led the front end of a mobile app that shipped to both stores at Proceedit, and I build a marketplace with payments and database-level access control on my own.",
    "Now I'm looking for a junior developer role at a bank or fintech in Tallinn.",
  ],

  // Header links, in page order.
  nav: [
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Stack", href: "/#stack" },
    { label: "Builds", href: "/#builds" },
    { label: "About", href: "/#about" },
    { label: "Outside", href: "/#outside" },
    { label: "GitHub", href: "/#activity" },
    { label: "Contact", href: "/#contact" },
  ] satisfies Link[],

  // The stamp in the hero, like the title block of a drawing.
  heroSpec: [
    ["Role", "Junior full-stack developer"],
    ["Site", "Tallinn, Estonia · 59.44°N 24.75°E"],
    ["In production", "TypeScript · PostgreSQL"],
    ["Learning", "Java · Spring Boot"],
  ] as [string, string][],

  // Three numbers, each linked to the place that proves it.
  metrics: [
    {
      label: "Automation",
      value: "24 → 2 min",
      context: "HR admin time per candidate, bachelor's thesis built for Proceedit",
      href: "/projects/onboarding-automation",
    },
    {
      label: "Speed",
      value: "100 / 90",
      context: "PageSpeed on SouCampus, desktop / mobile",
      href: "/soucampus",
    },
    {
      label: "Mobile app",
      value: "~200 users",
      context: "Registered in the CMI app, on the App Store and Google Play since March 2026",
      href: "/#cmi",
    },
  ] satisfies Metric[],

  projects: [
    {
      slug: "soucampus",
      title: "SouCampus",
      flagship: true,
      line: "A marketplace and studio site for Minecraft builds. I build it alone, from the database to production.",
      rows: [
        ["Role", "Sole engineer"],
        ["Period", "Jun 2026 – present"],
        ["Stack", "Next.js, TypeScript, Supabase (PostgreSQL, RLS), Stripe, Vercel"],
        ["Checked", "Security audit: RLS policies, Stripe webhook signatures, file uploads"],
        ["Tests", "About 350 automated tests in CI on every push"],
        ["Speed", "PageSpeed 100 desktop / 99 mobile, SEO 100"],
        ["Payments", "Stripe checkout is built, not switched on yet"],
        ["Result", "3 custom-order clients, 5 maps sold directly"],
      ],
      tags: [
        "TypeScript",
        "Next.js",
        "React",
        "Node.js",
        "Tailwind CSS",
        "Motion",
        "Supabase (PostgreSQL)",
        "Stripe",
        "Google Analytics",
        "Vercel",
      ],
      link: { label: "soucampus.online", href: "https://soucampus.online" },
      caseStudy: "/soucampus",
      // Screen recording of the live site: landing → portfolio → marketplace.
      media: {
        kind: "video",
        src: "/projects/soucampus-hd.mp4",
        poster: "/projects/soucampus-hd-poster.webp",
        alt: "Screen recording: SouCampus landing page, then the portfolio, then the marketplace",
      },
    },
    {
      slug: "cmi",
      title: "CMI mobile app",
      flagship: true,
      // What CMI is: from its App Store / Google Play listing and proceedit.shop.
      line: "Continuous Market Insights: market analytics on a phone, made at proceedit. I designed and built the front end and worked out the new database with the backend developer.",
      rows: [
        ["Role", "Design and front end; database design with the backend developer"],
        ["Period", "From June 2025"],
        ["Stack", "Flutter, FlutterFlow"],
        ["Team", "About 8–10 people over time"],
        ["Pace", "First working version in 6 months"],
        ["Shipped", "App Store and Google Play, March 2026"],
        ["Result", "~200 registered users"],
      ],
      tags: ["FlutterFlow", "Flutter", "PostgreSQL", "GraphQL", "Google Play", "App Store"],
      link: { label: "App Store", href: "https://apps.apple.com/us/app/cmi-ai-driven-market-analysis/id6754933246" },
      caseStudy: "/projects/cmi",
      moreLinks: [
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.mycompany.cticontinuoustradinginsightsapplication",
        },
      ],
      // Promo screens made by Proceedit's designer.
      media: {
        kind: "slides",
        images: [
          { src: "/projects/cmi-subscription.webp", alt: "CMI app: the subscription screen on a phone" },
          { src: "/projects/cmi-insights.webp", alt: "CMI app: the market insights screen" },
          { src: "/projects/cmi-themes.webp", alt: "CMI app in light and dark themes" },
          { src: "/projects/cmi-plans.webp", alt: "CMI app: choosing a plan" },
        ],
      },
    },
    {
      slug: "crossdesk",
      title: "Crossdesk",
      flagship: true,
      line: "B2B matching where each side's figures stay private. A working MVP in 2 days at a hackathon, in a team of three.",
      rows: [
        ["My part", "Design and front end, sign-in, the company directory with its RLS, many product ideas"],
        ["Event", "Vibe Sprint 2026 (Startup Garage), 18–19 Sep 2026"],
        ["Team", "Three people"],
        ["Stack", "Next.js, TypeScript, Supabase, Claude API"],
        ["Result", "Working MVP in 2 days; 4th in our category"],
        ["After", "IGNITER pre-accelerator; paused now"],
      ],
      tags: ["TypeScript", "Next.js", "React", "Node.js", "Tailwind CSS", "Supabase", "Claude API", "Tavily", "Stripe", "Zod", "Vercel"],
      badge: "MVP",
      link: { label: "Live demo", href: "https://crossdeskmatch.vercel.app/" },
      caseStudy: "/projects/crossdesk",
      media: {
        kind: "video",
        src: "/projects/crossdesk-hd.mp4",
        poster: "/projects/crossdesk-hd-poster.webp",
        alt: "Screen recording: the animated Crossdesk landing page",
      },
    },
    {
      slug: "onboarding-automation",
      title: "Hiring and onboarding automation",
      // Thesis "Automated System for Onboarding in a Medium-Sized Company"
      // (University of Tartu, 2026).
      line: "My bachelor's thesis, built for Proceedit: n8n takes a candidate from the application email to the first working day.",
      rows: [
        ["Result", "HR admin time per candidate: 24 → 2 minutes (−91.6%)"],
        ["Stack", "n8n, OpenAI, Gmail / Google Workspace, Jira"],
        ["Where", "University of Tartu, 2026"],
      ],
      tags: ["n8n", "JavaScript", "Google Sheets", "Gmail", "Google Calendar", "Google Drive", "Jira", "OpenAI API"],
      caseStudy: "/projects/onboarding-automation",
      media: {
        kind: "flow",
        steps: ["Gmail", "OpenAI API", "Google Sheets", "Google Calendar", "Google Drive", "Jira"],
        alt: "The n8n workflow: Gmail, OpenAI, Google Sheets, Google Calendar, Google Drive, Jira",
      },
    },
    {
      slug: "proceedit-website",
      title: "Proceedit website",
      line: "The company website on Shopify. I am a co-author: part of the front end and the design.",
      rows: [
        ["Result", "Desktop PageSpeed 70 → 88, page weight −40%"],
        ["Stack", "Shopify, Liquid, HTML, CSS, JavaScript"],
        ["Role", "Co-author"],
      ],
      // Stack as detected on the live site. TODO: keep only what you worked with.
      tags: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript", "PageFly", "Shopify Metaobjects", "Lottie", "Rive", "Spline"],
      link: { label: "proceedit.shop", href: "https://proceedit.shop/" },
      media: {
        kind: "video",
        src: "/projects/proceedit-hd.mp4",
        poster: "/projects/proceedit-hd-poster.webp",
        alt: "Screen recording: the Proceedit website landing page",
      },
    },
    {
      slug: "botcampus",
      caseStudy: "/projects/botcampus",
      title: "BotCampus",
      // Private repository SouCampusV2/soucampusBot. The code was not written by
      // hand: say "built and run"; never claim hand-written code (brief, rule 2).
      // TODO: screenshots of the order flow on the Discord server.
      line: "A Discord bot that runs SouCampus build orders, from the first ticket to the client's review.",
      rows: [
        ["My part", "Built it alone and run it on my own VPS"],
        ["Flow", "Ticket → order form → builder quotes → client picks a builder → payment confirmed → delivery → review"],
        ["Website", "Posts from soucampus.online to Discord; reviews and portfolio drafts go back to the site"],
        ["Stack", "Node.js, discord.js, SQLite; tests and CI on GitHub Actions"],
        ["Result", "3 orders handled through the bot so far"],
      ],
      tags: ["Node.js", "JavaScript", "SQLite", "GitHub Actions"],
      media: {
        kind: "list",
        label: "Order flow in Discord",
        items: ["Ticket", "Order form", "Quotes", "Pick a builder", "Payment", "Delivery", "Review"],
      },
    },
    {
      slug: "soutools",
      title: "SouTools",
      // The repository is private. Wording stays on what the tools are and do.
      // TODO: screenshots or a video of the tools in the editor.
      line: "Terrain tools I built for my own building work: an add-on for the Axiom editor in Minecraft.",
      rows: [
        ["What", "About ten tools for shaping landscape"],
        ["Platform", "Java add-on for the Axiom editor (Fabric)"],
        ["Releases", "Built and released through GitHub Actions, with auto-update"],
        ["Stack", "Java 21, Fabric, Axiom API, GitHub Actions"],
        ["Result", "A 30-minute task takes 2 minutes; a full build 15-30 min instead of 3-4 hours"],
        ["Users", "10 builders use it; not on sale yet"],
      ],
      tags: ["Java", "Fabric", "GitHub Actions", "Python", "PowerShell"],
      caseStudy: "/projects/soutools",
      media: {
        kind: "list",
        label: "Axiom add-on",
        items: ["Floating Rock", "Carved Rock", "Palette Brush", "Ocean Floor", "Bushes"],
      },
    },
    {
      slug: "soucampus-scanner",
      title: "soucampus-scanner",
      line: "A separate service that checks every map uploaded to SouCampus before the listing goes live: archive safety, what is inside, antivirus.",
      rows: [
        ["My part", "Built it alone; security audit done"],
        ["Stack", "Java 21, Spring Boot, ClamAV"],
        ["Checked", "40 JUnit tests"],
        ["Rule", "If the service is down, the file is rejected, not let through"],
        ["Status", "Built and audited; deploy in Docker on the VPS is next"],
      ],
      tags: ["Java", "Spring Boot", "Docker"],
      caseStudy: "/soucampus",
      media: {
        kind: "list",
        label: "Upload check",
        items: ["Upload", "Archive safety", "What is inside", "ClamAV", "Verdict"],
      },
    },
    // TODO: fourth flagship slot is reserved for the Java project (transfers API).
  ] satisfies Project[] as Project[],

  // Minecraft: eight years of client work. One strip on the home page.
  // TODO: a /builds page with renders; until then the link goes to soucampus.online.
  minecraft: {
    title: "Minecraft level design",
    period: "2018 – present",
    line: "My first paid build was in 2018. Since then: maps and structures for multiplayer servers, from the client's brief to the delivered build.",
    facts: [
      ["Servers", "Luckycraft, GuardiumMC, RamboMC, BreadBuilds, AstroSMP"],
      ["Studio work", "As a contract builder: builds for MrBeast projects and Minecraft Marketplace partners"],
      ["TikTok", "@soucampus: 1.8K followers, 168K likes"],
    ] as [string, string][],
    // Do not use MrBeast logos.
    links: [
      { label: "See the builds", href: "https://soucampus.online/portfolio" },
      { label: "TikTok", href: "https://www.tiktok.com/@soucampus" },
    ] satisfies Link[],
    media: {
      src: "/projects/minecraft-hd.mp4",
      poster: "/projects/minecraft-hd-poster.webp",
      alt: "Screen recording: browsing Minecraft builds in the soucampus.online portfolio",
    },
  },

  // Newest first. Proceedit: only dated facts sit under a role; the rest goes
  // under "Across the whole time".
  experience: [
    {
      role: "Founder & Sole Engineer",
      org: "SouCampus Builds",
      period: "Jun 2026 – Present",
      summary: "A marketplace and studio site for Minecraft builds, built alone from architecture to production.",
      highlights: [
        "Built the marketplace: categories, filters, ratings, collections, similar-map suggestions and a cart.",
        "Built the studio side: portfolio, client stories, custom orders, a wiki, changelog and support pages.",
        "Authentication and the database on Supabase (PostgreSQL), with row-level security deciding who reads each row.",
        "Stripe checkout is built; payments are not switched on yet.",
        "Ran a security audit before the relaunch: row-level security policies, Stripe webhook signatures and file uploads.",
        "About 350 automated tests run in CI on every push.",
        "PageSpeed 100 on desktop and 99 on mobile in production, SEO 100.",
        "The site has already brought 3 custom-order clients; 5 maps sold directly.",
      ],
      tech: ["TypeScript", "Next.js", "React", "Node.js", "Tailwind CSS", "Motion", "Supabase (PostgreSQL)", "Stripe", "Google Analytics", "REST APIs", "GitHub", "Vercel"],
    },
    {
      role: "Full Stack Developer → Head of Application Unit",
      org: "Proceedit",
      period: "Jan 2025 – Jun 2026",
      summary: "Fintech company (AI market analytics), Barcelona, remote. Three positions between January 2025 and June 2026.",
      roles: [
        {
          role: "Head of Application Unit",
          period: "Mar 2026 – Jun 2026",
          highlights: [
            "Ran the application unit: up to 10 people at a time, developers and three designers. About 20 people went through the unit over time.",
            "Worked every day with designers, developers, business, marketing and the CEO.",
            "The CMI app went live on the App Store and Google Play in March 2026 and reached ~200 registered users.",
          ],
        },
        {
          role: "Frontend Supervisor",
          period: "Aug 2025 – Mar 2026",
          highlights: [
            "Designed and built the front end of the CMI mobile app in Flutter and FlutterFlow, with one other designer and two other developers.",
            "First working version in December 2025, 6 months after the start.",
            "Legal compliance work around August–September 2025: reworked many sections of the company website.",
            "Put the documentation in order: wrote usage docs and FlutterFlow tutorials so new interns could start on their own.",
            "Worked out the new database with the backend developer: real users, credit accounts and subscriptions instead of duplicated data; the backend code was mostly theirs.",
          ],
        },
        {
          role: "Full Stack Developer",
          period: "Jan 2025 – Aug 2025",
          highlights: [
            "Before CMI: worked on another company website and its design, and on a second app that was never finished because the plans kept changing.",
            "Taught the interns to work with FlutterFlow.",
            "CMI development started in June 2025: turned Figma designs into Flutter and FlutterFlow screens for iOS and Android.",
          ],
        },
      ],
      // TODO: move each line under the right position once the dates are known.
      highlightsLabel: "Across the whole time",
      highlights: [
        "Ran Figma UX reviews of every design: iterations per design went from 4-5 to 1-2.",
        "Approved 50+ builds through TestFlight and Google Play testing and handled about half of 100+ bug reports from 30 internal and external testers.",
        "Created hiring test tasks and onboarding guides: new hires worked on their own after 2 weeks instead of 3. Trained about 15 interns.",
        "Co-author of the company website on Shopify (Liquid): desktop PageSpeed 70 → 88, page weight −40%.",
        "Built the hiring and onboarding automation for the company as my bachelor's thesis (n8n, OpenAI, Gmail / Google Workspace, Jira): HR admin time per candidate 24 → 2 minutes.",
      ],
      tech: ["Flutter", "FlutterFlow", "Google Play", "App Store", "GraphQL", "REST APIs", "PostgreSQL", "Shopify", "HTML", "CSS", "JavaScript", "n8n", "Figma", "Jira"],
    },
    {
      // Note: one older CV says "Data Analytics Intern, 15 May – 15 Aug 2023".
      role: "Data Analyst",
      org: "Sayara International",
      period: "Apr 2023 – Oct 2023",
      summary: "Remote. Reports on narratives about the war in Ukraine, from media data.",
      highlights: ["Collected and organized media data in YouScan and Excel and turned it into reports."],
      tech: ["YouScan", "Excel", "Word"],
    },
    {
      role: "Freelance Minecraft Level Designer & Tool Developer",
      org: "Self-employed",
      period: "2018 – Present",
      summary: "Maps and structures for 85+ clients worldwide; first paid build in 2018.",
      // TODO: confirm/extend: pricing & scoping orders, deadlines, leading other builders, Discord community.
      highlights: [
        "English has been my working language with clients since 2018.",
        "Built for servers including Luckycraft, GuardiumMC, RamboMC, BreadBuilds and AstroSMP.",
        "As a contract builder for a studio: builds for MrBeast projects and Minecraft Marketplace partners.",
      ],
      tech: ["Level design", "Multiplayer servers", "Client support", "Ticket handling", "Client communication (English)", "TikTok", "Content creation"],
    },
  ] satisfies Job[] as Job[],

  // The stack block on the home page, three honest levels. The full list with
  // notes is on /tech-stack (`tech` and `skillLevels` below).
  stack: [
    {
      level: "In production",
      note: "Runs in products people use",
      items: ["TypeScript", "Next.js", "React", "PostgreSQL", "Supabase", "Stripe", "Tailwind CSS", "Vercel", "Flutter", "FlutterFlow", "Shopify", "Docker", "GitHub Actions"],
    },
    {
      level: "Used in projects",
      note: "Built something real with it",
      items: ["Node.js", "SQLite", "n8n", "OpenAI API", "Claude API", "REST APIs", "GraphQL", "Liquid", "Figma", "Git"],
    },
    {
      level: "Learning now",
      note: "Java and Spring Boot since October 2026",
      items: ["Java", "Spring Boot", "Kubernetes"],
    },
  ],

  // Technologies, grouped as on the /tech-stack page. Icons come from
  // simple-icons (see components/TechIcon.tsx); add new names there too.
  tech: [
    {
      category: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Tailwind CSS", "Motion"],
    },
    {
      category: "Backend & Languages",
      items: ["Node.js", "REST APIs", "GraphQL", "Zod", "Stripe", "Java", "Spring Boot", "Python", "PHP", "C#", "C++"],
    },
    {
      category: "Databases",
      items: ["Supabase", "PostgreSQL", "MySQL", "SQLite"],
    },
    { category: "Mobile", items: ["Flutter", "FlutterFlow", "Google Play", "App Store"] },
    {
      category: "AI & Automation",
      // AI only as something built into a product, never as a list of AI tools.
      items: ["OpenAI API", "Claude API", "Tavily", "n8n", "Make.com"],
    },
    {
      category: "CMS & Marketing",
      items: ["Shopify", "Shopify Metaobjects", "Liquid", "PageFly", "SEO Optimization", "Google Analytics"],
    },
    { category: "Design & Motion", items: ["Figma", "Canva", "Lottie", "Rive", "Spline"] },
    {
      category: "Workspace & Data",
      items: ["Google Sheets", "Gmail", "Google Calendar", "Google Drive", "Excel", "PowerPoint", "Word", "YouScan"],
    },
    {
      // Delivery & support side, for coordination / governance / support roles.
      category: "Delivery & Support",
      items: ["Team leadership", "Stakeholder coordination", "Client support", "Ticket handling", "Client communication (English)", "Jira"],
    },
    {
      category: "Games & Content",
      items: ["Level design", "Multiplayer servers", "Fabric", "TikTok", "Content creation"],
    },
    {
      category: "Tools & Deployment",
      items: ["Git", "GitHub", "GitHub Actions", "npm", "Docker", "Kubernetes", "PowerShell", "Vercel"],
    },
  ] satisfies TechGroup[] as TechGroup[],

  // How well each technology is known. Chips are highlighted by level and show
  // `note` as a tooltip. Names missing here render as plain chips.
  // DRAFT based on where each tool shows up in the projects above: correct freely.
  skillLevels: {
    // Used a lot / right now
    TypeScript: { level: "core", note: "Every day: SouCampus, Crossdesk and this site" },
    JavaScript: { level: "core", note: "Every web project, plus custom logic in n8n" },
    HTML: { level: "core", note: "Every web project; refactored legacy markup at Proceedit" },
    CSS: { level: "core", note: "Every web project; refactored legacy styles at Proceedit" },
    React: { level: "core", note: "SouCampus, Crossdesk and this site" },
    "Next.js": { level: "core", note: "SouCampus, Crossdesk and this site (App Router)" },
    "Node.js": { level: "core", note: "Server side of SouCampus and Crossdesk" },
    "Tailwind CSS": { level: "core", note: "Styling in all my current web projects" },
    Motion: { level: "core", note: "Animations on SouCampus and this site" },
    Supabase: { level: "core", note: "Auth, database and row-level security in SouCampus and Crossdesk" },
    "Supabase (PostgreSQL)": { level: "core", note: "Auth, database and row-level security in SouCampus" },
    PostgreSQL: { level: "core", note: "Through Supabase in SouCampus and Crossdesk" },
    Stripe: { level: "core", note: "Checkout in SouCampus (built, not switched on yet)" },
    Flutter: { level: "core", note: "Front end of the CMI app at Proceedit, from Jun 2025" },
    FlutterFlow: { level: "core", note: "Front end of the CMI app at Proceedit, from Jun 2025" },
    n8n: { level: "core", note: "Internal automations at Proceedit and my bachelor's thesis" },
    Figma: { level: "core", note: "From design concepts to the CMI app and the Proceedit site" },
    Shopify: { level: "core", note: "Proceedit corporate website" },
    Git: { level: "core", note: "Every project" },
    GitHub: { level: "core", note: "Every project; team workflow on Crossdesk" },
    npm: { level: "core", note: "Every JavaScript project" },
    Vercel: { level: "core", note: "Deploys SouCampus, Crossdesk and this site" },
    Jira: { level: "core", note: "Delivery tracking at Proceedit" },
    "Google Analytics": { level: "core", note: "Set up and used on SouCampus" },
    "REST APIs": { level: "core", note: "SouCampus back end; integrations in n8n" },
    "Google Play": { level: "core", note: "Published the CMI app" },
    "App Store": { level: "core", note: "Published the CMI app" },
    "OpenAI API": { level: "core", note: "AI agent that parses job applications in my n8n thesis" },
    "SEO Optimization": { level: "core", note: "Restructured content and code on the Proceedit site" },
    "Google Sheets": { level: "core", note: "The data layer of my n8n onboarding system" },
    Gmail: { level: "core", note: "Triggers and emails in my n8n onboarding system" },
    "Google Calendar": { level: "core", note: "Automatic interview booking in my n8n onboarding system" },
    "Google Drive": { level: "core", note: "Contracts and access sharing in my n8n onboarding system" },
    "Team leadership": { level: "core", note: "Head of Application Unit at Proceedit: up to 10 people at a time" },
    "Stakeholder coordination": { level: "core", note: "Daily work with designers, developers, business, marketing and the CEO at Proceedit" },
    "Client support": { level: "core", note: "Years of Minecraft client work, from request to delivery" },
    "Ticket handling": { level: "core", note: "Client requests and revisions through tickets" },
    "Client communication (English)": { level: "core", note: "Daily with clients from many countries" },
    "Level design": { level: "core", note: "Minecraft maps and builds since 2018" },
    "Multiplayer servers": { level: "core", note: "Builds for Luckycraft, GuardiumMC, RamboMC, AstroSMP and more" },
    TikTok: { level: "core", note: "Grew @soucampus to 1.8K followers and 168K likes" },
    "Content creation": { level: "core", note: "52 build videos on @soucampus" },
    // Learned earlier / only touched
    GraphQL: { level: "familiar", note: "Used in the CMI app; the API layer was mostly the team's work" },
    Python: { level: "familiar", note: "Learned earlier; used for smaller tasks" },
    PHP: { level: "familiar", note: "Learned earlier; not used in recent projects" },
    "C#": { level: "familiar", note: "University course" },
    "C++": { level: "familiar", note: "Learned earlier; not used in recent projects" },
    "Vue.js": { level: "familiar", note: "Tried it; React is my main framework" },
    MySQL: { level: "familiar", note: "Learned earlier; PostgreSQL is my main database" },
    SQLite: { level: "familiar", note: "The database of BotCampus, my Discord bot" },
    Kubernetes: { level: "familiar", note: "Learning now" },
    Docker: { level: "core", note: "BotCampus runs in Docker on my VPS" },
    "GitHub Actions": { level: "core", note: "CI on every push: ~350 tests on SouCampus, 175 on BotCampus" },
    "Make.com": { level: "familiar", note: "Evaluated against n8n and Zapier in my thesis" },
    Liquid: { level: "familiar", note: "Shopify theme work on the Proceedit site" },
    PageFly: { level: "familiar", note: "Page builder on the Proceedit site" },
    Lottie: { level: "familiar", note: "Explored for animations on the Proceedit site" },
    Rive: { level: "familiar", note: "Explored for animations on the Proceedit site" },
    Spline: { level: "familiar", note: "Built a 3D model for the Proceedit site" },
    YouScan: { level: "familiar", note: "Media analysis at Sayara International, 2023" },
    Java: { level: "familiar", note: "Learning since October 2026; SouTools is written in Java" },
    "Spring Boot": { level: "familiar", note: "Learning since October 2026; the SouCampus file scanner is built on it" },
    Fabric: { level: "familiar", note: "The Minecraft mod loader SouTools runs on" },
    PowerShell: { level: "familiar", note: "The Windows auto-update task of SouTools" },
    "Claude API": { level: "familiar", note: "Built into Crossdesk: the agents that check the fit" },
    Zod: { level: "familiar", note: "Validation in the Crossdesk code base" },
    Tavily: { level: "familiar", note: "Fallback website reader in Crossdesk (set up by a teammate)" },
    "Shopify Metaobjects": { level: "familiar", note: "Structured content on the Proceedit site" },
    Canva: { level: "familiar", note: "Quick graphics and presentations" },
    Excel: { level: "familiar", note: "Data analysis at Sayara International, 2023" },
    PowerPoint: { level: "familiar", note: "Presentations and reports" },
    Word: { level: "familiar", note: "Reports at Sayara International, 2023" },
  } as Record<string, SkillLevel>,

  // GitHub Activity heatmap (public contribution data, refreshed daily).
  githubUser: "SouCampusV2",

  // "Outside the IDE". Cards show an illustration until `photo` is set.
  outside: {
    text: "Away from the keyboard I'm usually on a volleyball court or doing some other sport. I walk a lot and travel whenever I can. And yes, I still play Minecraft, plus a few rounds of Counter-Strike.",
    hobbies: [
      { name: "Volleyball", art: "volleyball" },
      { name: "Sport", art: "sport" },
      { name: "Walks", art: "walks" },
      { name: "Travel", art: "travel" },
      { name: "Minecraft", art: "minecraft" },
      { name: "Counter-Strike", art: "counter-strike" },
    ] satisfies Hobby[] as Hobby[],
  },

  // Case studies at /projects/[slug]. Facts only from REDESIGN_BRIEF.md section 3
  // and, for the thesis, from the thesis itself (owner's own work).
  cases: {
    "onboarding-automation": {
      title: "Hiring and onboarding automation",
      tagline:
        "My bachelor's thesis (University of Tartu, 2026), built for Proceedit: an n8n system that takes a candidate from the application email to the first working day.",
      facts: [
        { label: "Role", value: "Author: research, design, build" },
        { label: "Platform", value: "n8n, custom JavaScript" },
        { label: "Connected", value: "Gmail, OpenAI, Sheets, Calendar, Drive, Jira" },
        { label: "Result", value: "24 → 2 min per candidate" },
      ],
      sections: [
        {
          heading: "The problem",
          body: [
            "The company is a fintech of 50–100 people that hires three to ten people a month. Hiring ran by hand across email, Google Forms, one shared Google Sheet and Jira.",
            "Nothing sent alerts. HR had to watch the inbox for new applications, write every email, book interviews, prepare contracts and create accounts. Applications got missed, and new hires waited for access in their first days.",
          ],
          diagrams: [{ id: "onboarding-as-is", caption: "Before: seven phases, almost every step done by HR by hand" }],
        },
        {
          heading: "My role",
          body: [
            "I did the project alone. I knew the process from the inside: I went through it as a new hire at the company.",
          ],
          bullets: [
            "Interviewed the HR team and mapped the manual process step by step",
            "Ran surveys for HR staff and for new hires to get numbers, not only opinions",
            "Compared three tools and chose one",
            "Designed and built the workflow in n8n",
            "Measured the result against the manual baseline",
          ],
        },
        {
          heading: "Architecture",
          body: [
            "n8n works as an invisible layer between the tools HR already used. HR keeps working in the same Google Sheet. Changing a candidate's status in it starts the next step. The workflow has three parts:",
          ],
          points: [
            {
              title: "1. Intake",
              text: "A Gmail trigger catches new applications. An OpenAI model pulls the name, email and position out of free-form emails. The candidate becomes a row in Google Sheets, and the interview slot goes to Google Calendar.",
            },
            {
              title: "2. Status-driven pre-boarding",
              text: "Each status change in the sheet sends the candidate down one path: the test task with automatic reminders, a rejection email, or a contract copied from a template in Google Drive.",
            },
            {
              title: "3. IT setup",
              text: "Once a day the workflow picks up new hires. It creates the Jira user through the REST API, clones the onboarding tickets, tells the supervisor, shares the Drive folders and sends the welcome email. After seven days it adds the recurring team meetings.",
            },
          ],
          diagrams: [
            { id: "onboarding-n8n", caption: "The workflow in n8n: intake, pre-boarding, IT setup" },
            { id: "onboarding-data-flow", caption: "Data flow: Google Sheets is the single source of truth" },
          ],
        },
        {
          heading: "Decisions",
          points: [
            {
              title: "n8n, not Zapier or Make",
              text: "n8n can run on the company's own server, so contracts and personal details stay inside. It counts one run of a whole workflow, not every step, which keeps the price flat as hiring grows. And it lets me write JavaScript inside a step when no ready node exists.",
            },
            {
              title: "Keep Google Sheets",
              text: "The company did not want a new HR system. A status column turns the sheet into a simple state machine: HR moves a candidate forward by changing one value and never touches the automation.",
            },
            {
              title: "A person still reads the CV",
              text: "The AI only extracts data. The decision about a candidate stays with HR, so CV review keeps its 2 minutes in the comparison below.",
            },
          ],
        },
        {
          heading: "How I checked it",
          body: [
            "I compared HR time per candidate, step by step, before and after. The baseline figures came from the HR team. Interview time itself is not counted.",
          ],
          table: {
            head: ["HR task", "Before", "After"],
            rows: [
              ["CV review", "2 min", "2 min"],
              ["Shortlisting email", "~2 min", "0"],
              ["Booking the interview", "5 min", "0"],
              ["Rejection after the first interview", "1 min", "0"],
              ["Setting up the second interview", "7 min", "0"],
              ["Sending the test task", "1 min", "0"],
              ["Accounts and access", "5 min", "0"],
            ],
            foot: ["Total", "24 min", "2 min"],
          },
        },
        {
          heading: "What I would do differently",
          bullets: [
            "Google Sheets is the weak spot: it has no strict validation, and one wrong manual edit can break a trigger. Next step: PostgreSQL behind a small HR dashboard.",
            "The Jira node in n8n could not manage users, so I used direct HTTP requests and wait steps. If Jira answers slowly, account creation can time out. It needs retries and proper error handling.",
            "Offboarding is not automated yet. The next module would remove access to every tool when an employee's status changes to leaving.",
          ],
        },
        {
          heading: "Result",
          body: [
            "HR admin time per candidate went from 24 to 2 minutes, a 91.6% cut. The only manual step left is reading the CV.",
            "It is an MVP: it covers intake, pre-boarding and IT setup, not yet the whole employee lifecycle.",
          ],
        },
      ],
    },

    botcampus: {
      title: "BotCampus",
      tagline:
        "A Discord bot that runs SouCampus build orders, from the first ticket to the client's review. I built it and run it on my own server.",
      facts: [
        { label: "My part", value: "Built it alone; I run it" },
        { label: "Stack", value: "Node.js, discord.js, SQLite" },
        { label: "Checked", value: "175 automated tests, CI" },
        { label: "Result", value: "3 orders handled" },
      ],
      sections: [
        {
          heading: "Why I started it",
          body: [
            "Most clients and Minecraft builders have talked in Discord for years. It is where server owners, the people who buy builds, already are. So an order should start and end there, not in a form on another website.",
            "The idea is old. Over a couple of years I tried to write such a bot myself several times. BotCampus, started in July 2026, is the version that works.",
          ],
        },
        {
          heading: "My role",
          body: [
            "I built the bot alone: the order flow, every step and button, who may do what, and how it talks to the website. I test it live on the SouCampus server and run it on my own VPS.",
          ],
        },
        {
          heading: "How an order moves",
          body: [
            "Each order is a ticket with one status. Builders compete with quotes, the client chooses, a manager confirms the payment, and the client reviews the work at the end.",
          ],
          diagrams: [{ id: "botcampus-order-flow", caption: "One order, ticket to review. Red captions are the saved statuses" }],
        },
        {
          heading: "How it is built",
          body: [
            "A small Node.js process with a SQLite database. Every button carries an ID; one router sends each click to its handler.",
          ],
          diagrams: [{ id: "botcampus-system", caption: "One button press, what reacts to it, and the link to the website" }],
        },
        {
          heading: "Key design choices",
          points: [
            {
              title: "One status, one table of moves",
              text: "A ticket has one status column, and a table says which status can follow which. The move is a single SQL update with the allowed statuses in the condition, so a double click cannot confirm a payment twice.",
            },
            {
              title: "Every button is a public door",
              text: "Discord does not check who presses a button. So each handler first checks the person: the client of this ticket, or a manager by the role set on the server, never by a role name.",
            },
            {
              title: "Time lives in the database",
              text: "Reminders and deleting closed channels are dates in the database, checked on a schedule. A restart loses nothing; a failed step runs again on the next pass.",
            },
            {
              title: "A queue to the website",
              text: "Reviews and portfolio drafts go to soucampus.online only with the client's consent, through a queue. Every request is signed, failed ones are retried with growing pauses.",
            },
          ],
        },
        {
          heading: "How it is checked",
          bullets: [
            "175 automated tests run on fake Discord objects and an in-memory database; every new handler gets a test that an outsider is refused.",
            "GitHub Actions runs them on Node 22 and 24 on every push.",
            "Live runs on the server: the first real order went from the form to a confirmed payment in November 2026.",
          ],
        },
        {
          heading: "What is next",
          bullets: [
            "Orders paid 50/50: today the bot knows one payment status; the second half should be its own step.",
            "Switch on the bot-to-website bridge on the server; the code is ready.",
            "A team of builders, so orders go to quotes instead of being taken by me.",
          ],
        },
        {
          heading: "Result",
          body: [
            "3 orders handled through the bot so far. It runs 24/7 on my VPS in Docker, with a daily database backup.",
          ],
        },
      ],
    },
    soutools: {
      title: "SouTools",
      tagline:
        "An add-on for the Axiom editor in Minecraft with about ten terrain tools. I built them for my own landscape work.",
      facts: [
        { label: "My part", value: "Built it alone; test it in my builds" },
        { label: "Stack", value: "Java 21, Fabric, Axiom API" },
        { label: "Releases", value: "GitHub Actions, auto-update" },
        { label: "Users", value: "10 builders" },
      ],
      sections: [
        {
          heading: "Why I made it",
          body: [
            "I build landscapes for clients. Floating rocks, reefs, bushes and rock formations are slow to build block by block in Axiom, the editor builders use. I wanted tools made for exactly these shapes.",
            "So I designed tools that build them from a few points and a handful of settings, and I use them in my own builds.",
          ],
        },
        {
          heading: "My role",
          body: [
            "I built every tool alone: the shapes, the settings and their limits, the presets, and how they behave in Axiom. I test them in real builds.",
          ],
        },
        {
          heading: "The tools",
          points: [
            { title: "Floating Rock", text: "Floating islands and rock spikes from hanging columns, with a rounded version that bends and smooths into boulders." },
            { title: "Carved Rock and Mesa Rock", text: "Rock formations rebuilt from reference builds: tilted plates, terraces, grooves and cuts." },
            { title: "Twist Spline", text: "A twisted shape swept along points: horns, tentacles, arches." },
            { title: "Ocean Floor", text: "Decorates existing water like the game does: seagrass, kelp, corals, sea pickles." },
            { title: "Water Surface and Bushes", text: "Lily pads and petals on water; layered leaf bushes with tall plants, only on the chosen ground." },
            { title: "Palette Brush", text: "Repaints a build dark to light with a block palette and keeps every stair, slab and rotation." },
          ],
        },
        {
          heading: "How a builder uses it",
          diagrams: [{ id: "soutools-use", caption: "One tool, inside Axiom's own editor" }],
        },
        {
          heading: "How releases work",
          body: [
            "Builders should never install an update by hand. Every push builds a new release, and the add-on updates itself.",
          ],
          diagrams: [{ id: "soutools-release", caption: "From a push to an updated game" }],
        },
        {
          heading: "How it is checked",
          bullets: [
            "The build fails if the code calls anything in Axiom or Minecraft that does not exist in the target version.",
            "I try the tools in my own builds.",
          ],
        },
        {
          heading: "What is next",
          bullets: [
            "Better tools and new ones: paths, more kinds of rocks and other terrain.",
            "Protection, so the add-on cannot be shared freely.",
            "Publishing on Modrinth or a similar platform, with updates through it.",
            "One jar that works on every Minecraft and Axiom version.",
          ],
          body: [
            "10 builders already use the tools. A task that took 30 minutes now takes 2, and a full build 15-30 minutes instead of 3-4 hours. I plan to launch SouTools as a paid product once it is in good shape, and I am working out how to sell and promote it. It is not on sale yet.",
          ],
        },
      ],
    },

    cmi: {
      title: "CMI mobile app",
      tagline:
        "Continuous Market Insights: Proceedit's AI market analysis on a phone. I designed and built the front end and worked out the new database with the backend developer.",
      facts: [
        { label: "My part", value: "Design, front end, database design" },
        { label: "Stack", value: "Flutter, FlutterFlow" },
        { label: "Shipped", value: "App Store and Google Play, March 2026" },
        { label: "Result", value: "~200 registered accounts" },
      ],
      sections: [
        {
          heading: "The problem",
          body: [
            "Proceedit already had an AI analysis of markets: stocks, Bitcoin and more. People could only read it in a browser or wait for the email.",
            "The app brings it to the phone: insights, push notifications the moment something happens, the balance and the account in one place. Buying and selling inside the app was the next step, but it needs licences, so it was not shipped.",
          ],
          diagrams: [{ id: "cmi-delivery", caption: "From browser and email to a phone app with push notifications" }],
        },
        {
          heading: "My role",
          body: [
            "About 8–10 people worked on CMI over time. I was in the core of it from June 2025:",
          ],
          bullets: [
            "Designed the screens together with one other designer",
            "Built the front end with two other developers",
            "Planned the product with a colleague",
            "Worked out with the backend developer how the backend and the database should work",
            "From March 2026, as Head of the Application Unit, ran the team of up to 10 people",
          ],
        },
        {
          heading: "The database rework",
          body: [
            "The data model we inherited did not fit the product. Tables were badly linked, the same data sat in many places, and some data was missing. There were no real users either, only one-time payments.",
            "Credits and subscriptions needed real accounts, so the schema was redesigned around them.",
          ],
          diagrams: [{ id: "cmi-data-model", caption: "Before and after the rework" }],
        },
        {
          heading: "Decisions",
          points: [
            {
              title: "One place for each fact",
              text: "Users, credit accounts and subscriptions became separate, linked tables. No copies of the same data, so a balance cannot disagree with itself.",
            },
            {
              title: "The right tool for each platform",
              text: "Flutter and FlutterFlow were chosen before the team, so the app would run everywhere. I argued that each platform should get its own tool, React for the web, and agreed it with the company owner shortly before I left.",
            },
            {
              title: "First month free",
              text: "New users got a free month, then a monthly charge in credits based on how much they used.",
            },
          ],
        },
        {
          heading: "How we checked it",
          bullets: [
            "TestFlight builds on iOS and manual runs on Android before every store release.",
            "No automated tests: we did not find a good way to test FlutterFlow screens. That is the first thing I would change.",
          ],
        },
        {
          heading: "What I would do differently",
          bullets: [
            "React Native instead of Flutter and FlutterFlow.",
            "Get the licence early: without it the app cannot do the most useful thing, buying and selling.",
            "A plain monthly subscription instead of credits.",
            "Automated tests from the first screen.",
          ],
        },
        {
          heading: "Result",
          body: [
            "The first working version in 6 months (June – December 2025), on the App Store and Google Play since March 2026, about 200 registered accounts.",
          ],
          figures: [
            {
              src: "/projects/cmi-themes.webp",
              alt: "CMI app in light and dark themes, from the store listing",
              caption: "From the store listing: light and dark themes",
              width: 1280,
              height: 720,
            },
          ],
        },
      ],
    },
    crossdesk: {
      title: "Crossdesk",
      tagline:
        "Private B2B matching: companies describe their services in public and their problems in private, AI agents check the fit, and people meet only when the terms fit. Built in a team of three in two days.",
      facts: [
        { label: "My part", value: "Design, front end, sign-in, directory" },
        { label: "Event", value: "Vibe Sprint 2026, 18–19 Sep" },
        { label: "Team", value: "Three people" },
        { label: "Result", value: "MVP in 2 days, 4th in category" },
      ],
      sections: [
        {
          heading: "The problem",
          body: [
            "A big company sometimes needs help fast, for example when its servers go down. It cannot ask in public: the news alone can hurt its sales and its share price. So it asks people it knows, and hopes.",
            "A small company has the opposite problem. It can help, but nobody reads its cold emails.",
            "Crossdesk connects the two in private. The buyer describes the problem, the platform finds vendors that fit by their reviews and scores, and nobody sees the problem until both sides agree.",
          ],
        },
        {
          heading: "My role",
          body: [
            "We built it at a hackathon in a team of three. Many of the product ideas were mine. In the code, from the commit history of the public repository:",
          ],
          bullets: [
            "Design: the look, the design system, the logo, and design labs we tried and later removed",
            "Front end: sign-in and sign-up with Google, password reset, onboarding, the dashboard, the problem screens, the landing page, terms and privacy pages",
            "Back end: page protection and the sign-in flow, the company profile actions",
            "The company directory: its database table with its access rule (RLS) and the website reader behind it",
          ],
        },
        {
          heading: "How it works",
          diagrams: [
            { id: "crossdesk-flow", caption: "One company's path. Red captions are my part" },
            { id: "crossdesk-directory", caption: "The company directory: all of it is my part" },
          ],
        },
        {
          heading: "Decisions",
          points: [
            {
              title: "Read the website instead of a long form",
              text: "Sign-up asks three things. The company pastes its website, and the reader fills the rest of the profile: city, size, languages, logo, services. The user only adds what the site did not say.",
            },
            {
              title: "A directory before anyone joins",
              text: "An empty marketplace is useless. The directory shows real companies read off their public sites, so a new member has something to browse on day one. These companies never take part in matching.",
            },
            {
              title: "Read by members, written by the server",
              text: "Everything in the directory is already public, so every signed-in user may read it. Only the server may write, which the database itself enforces with row-level security.",
            },
          ],
        },
        {
          heading: "What I would do differently",
          bullets: [
            "Prepare before the event. We had the idea early but no documents, no screen list, no flow; drawing those first would have saved hours.",
            "Record a short demo video. We clicked through the live site, and the jury's only advice was a sharper demo.",
            "A separate backend service for the private data. Row-level security works, but for data this sensitive I would keep the front end and the back end fully apart.",
          ],
        },
        {
          heading: "Result",
          body: [
            "A working MVP in two days, live on Vercel. 4th place in our category, where the top three went on; the jury liked the product. After the event the project went through the IGNITER pre-accelerator and is paused now.",
          ],
        },
      ],
    },
  } as Record<string, CaseStudy>,

  // Case study page: /soucampus. Facts only from this file.
  // TODO: add the story behind key decisions and any numbers (users, sales, orders)
  // you want public.
  soucampusCase: {
    title: "SouCampus",
    tagline:
      "A marketplace for premium Minecraft maps and builds, built solo from architecture to production deployment.",
    facts: [
      { label: "Role", value: "Founder & sole developer" },
      { label: "Timeline", value: "Jun 2026 – Present" },
      { label: "PageSpeed", value: "100 desktop / 99 mobile" },
      { label: "Status", value: "Live; payments built, not switched on yet" },
    ],
    sections: [
      {
        heading: "The product",
        body: [
          "SouCampus is a Minecraft build business in one product. The studio side takes custom orders for maps, spawns and whole worlds, with a portfolio and client stories. The marketplace lists ready-made maps and builds. Checkout with instant download is built, but payments are not switched on yet.",
          "In the first 6 months the site got 2,000+ visitors with organic traffic only, through SEO and AI-search optimization, without paid ads. So far it has brought 3 custom-order clients, and 5 maps were sold directly.",
        ],
      },
      {
        heading: "Business",
        // TODO: add numbers from the business plan you are happy to make public.
        body: [
          "I wrote the business plan myself. It combines two revenue streams: custom build commissions and marketplace sales of ready-made maps that anyone can buy without waiting for an order.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "The whole product alone: architecture, front end, database, payments and production deployment",
          "Authentication and accounts",
          "Database-level access control with Supabase row-level security, so the database itself decides who can read or change each row",
          "Checkout with Stripe (built, not switched on yet)",
          "A security audit before the relaunch: row-level security policies, Stripe webhook signatures and file uploads",
          "Marketplace browsing: categories (spawns and hubs, adventure and RPG, minigames and PvP, buildings, interiors, landscape, assets), filters, collections and free maps",
          "Listing pages with ratings, purchase and view counts, comments with moderation and a cart",
          "Similar maps picked by category, type and theme, not at random",
          "A wiki that answers the questions buyers used to ask in Discord, plus a changelog and support pages",
        ],
      },
      {
        heading: "Performance",
        body: [
          "Speed is part of the product: SouCampus scores 100 on Google PageSpeed on desktop and 99 on mobile, and 100 for SEO.",
          "The reports below are a separate check: Lighthouse 12.8 run from my own machine on 14 November 2026. It gave 99 on desktop and 93 on mobile. Scores move a few points between runs and tools.",
        ],
      },
      {
        heading: "What's next",
        planned: true,
        body: [
          "The file scanner was the first item on this list, and it is built. It is a separate Java 21 and Spring Boot service with ClamAV next to it. It checks every uploaded map before the listing goes live: archive safety, what is actually inside, antivirus. If the service is down, the file is rejected rather than quietly let through. It has been through a security audit: only exact download hosts, a cap on parallel scans, symlinks rejected. Next step: deploy it in Docker on the VPS.",
        ],
        bullets: [
          "A design pass, a logo and a brand identity.",
          "Live payments. Several sellers have agreed to sell on SouCampus, so Stripe goes from test mode to live, with payouts to authors.",
          "A better creator experience: clearer pages for adding a map and sales statistics for sellers.",
          "Gamification, so people have more reasons to come back to the site.",
          "Discord bot upgrades: Stripe payment links from a ticket, 50/50 prepayment for large orders, reply templates for managers, a review reminder for clients, an early-access role for Discord members and AI-drafted showcase posts from the site's admin.",
          "Later: SouCampus Ledger, a separate Java service that keeps the marketplace's money records, and a Patreon-style subscription inside the shop.",
        ],
      },
    ] satisfies CaseSection[] as CaseSection[],
    // Proof for the Performance section. Re-shoot when the site changes.
    lighthouse: [
      {
        src: "/projects/soucampus-lh-desktop.webp",
        alt: "Lighthouse report for soucampus.online, desktop: performance 99, accessibility 96, best practices 100, SEO 100",
        caption: "Desktop · Performance 99 · Accessibility 96 · Best practices 100 · SEO 100",
      },
      {
        src: "/projects/soucampus-lh-mobile.webp",
        alt: "Lighthouse report for soucampus.online, mobile: performance 93, accessibility 96, best practices 100, SEO 100",
        caption: "Mobile · Performance 93 · Accessibility 96 · Best practices 100 · SEO 100",
      },
    ],
    gallery: [
      { src: "/projects/soucampus-home.webp", alt: "SouCampus landing page", caption: "Landing" },
      { src: "/projects/soucampus-portfolio.webp", alt: "Portfolio of Minecraft builds", caption: "Portfolio" },
      { src: "/projects/soucampus-marketplace.webp", alt: "Marketplace with category filters and listings", caption: "Marketplace" },
      { src: "/projects/soucampus-listing.webp", alt: "Sky Cathedral listing with price and checkout", caption: "Listing & checkout" },
      { src: "/projects/soucampus-profile.webp", alt: "Public creator profile with maps, sales count and rating", caption: "Creator profile" },
      { src: "/projects/soucampus-wiki.webp", alt: "Wiki with guides for installing and using the maps", caption: "Wiki" },
      { src: "/projects/soucampus-update.webp", alt: "A changelog post about live notifications", caption: "Changelog" },
    ],
  },

  // TODO: no recommendations exist yet. The section stays hidden while this
  // array is empty. Add real quotes only — never placeholders.
  recommendations: [] as Recommendation[],

  education: {
    school: "University of Tartu, Narva College",
    degree: "BSc Information Technology Systems Development",
    period: "Sep 2022 – May 2026",
  },

  languages: [
    { name: "English", level: "C1" },
    { name: "Estonian", level: "B2" },
    { name: "Ukrainian", level: "Native" },
    { name: "Russian", level: "Native" },
  ] satisfies Language[],

  contact: {
    text: "Email is the fastest way to reach me.",
    email: "stavytskyiyevhenii@gmail.com",
    linkedin: "https://www.linkedin.com/in/eugenestavytskyi/",
    github: "https://github.com/SouCampusV2",
  },
} as const;
