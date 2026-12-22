/**
 * The portfolio has four home pages with the same facts and a different
 * emphasis: what comes first, which projects lead, which details are open.
 *
 *   /e   product & software engineering
 *   /p   product ownership first
 *   /f   engineering first
 *   /s   technical and customer support
 *
 * "/" keeps the earlier home page (content/legacy-home.ts).
 *
 * Numbers come from content/facts.ts and longer texts from content/site.ts,
 * so the pages never disagree on a fact. Job titles follow the CV of each
 * track (CVs of 22.12.2026).
 */
import { facts as f } from "./facts";
import { site, type Job, type Language, type Metric } from "./site";
import type { HomePath } from "./homes";

export type VariantId = "main" | "product" | "engineering" | "support";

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
  /** Only where the levels differ from site.languages. */
  languages?: Language[];
  contactText: string;
  /** Only the main page is listed for search engines. */
  index: boolean;
};

const p = f.proceedit;
const s = f.soucampus;
const location = "Tallinn, Estonia | EU Remote";

/* ---------- Experience bullets ---------- */

/**
 * The same bullets as in the CVs of 22.12.2026, one fact each, so a recruiter
 * who opens the site after a CV reads the same facts in the same words.
 */
const b = {
  // SouCampus
  built: "Built and run a marketplace for game maps end to end with Next.js, React, TypeScript and Supabase: a catalog with filters, product pages, a cart, creator uploads, an admin panel and live Stripe payments.",
  data: "Secured the data in PostgreSQL with row-level security, versioned migrations, rate limits and database functions that control every write.",
  auth: "Added sign-in with email, Google and Discord (OAuth), plus two-step verification for admins.",
  discord: "Integrated the Discord API and linked the site to my Discord order bot (Node.js, SQLite, Docker on a Linux VPS) through an HMAC-signed bridge with replay protection.",
  pay: "Made payments reliable with Stripe Checkout: a signed webhook records each order and handles refunds and disputes.",
  speed: `Scored PageSpeed ${s.pageSpeed} on desktop, ${s.pageSpeedMobile} on mobile and ${s.seo} for SEO.`,
  uploads: "Secured file uploads with type checks by content and limits against zip bombs and unsafe paths.",
  realtime: "Built live in-app notifications with Supabase Realtime.",
  visitors: `Grew it to ${s.visitors} visitors in 6 months with organic traffic only (SEO and AI-search optimization), plus ${s.orderClients} custom-order clients and ${s.mapSales} direct map sales.`,
  tests: `Set up ${f.testsTotal} automated tests across the marketplace and its services, run in CI with GitHub Actions on every push.`,
  orders: "Automated custom orders with a Discord bot that runs them from the first ticket and builder quotes to delivery and the client's review.",
  sellers: "Opened the marketplace to other sellers with an automatic check of every uploaded map.",
  offerBuilt: "Defined the offer, roadmap and two revenue lines, custom orders and marketplace sales, then designed, built and launched the product on my own, with live Stripe payments.",
  offerGrown: "Defined the offer, roadmap and two revenue lines, custom orders and marketplace sales, then launched and grew a marketplace and studio for Minecraft maps on my own.",
  // Proceedit
  screens: `Built about ${p.screensOwn.replace("~", "")} of the ${p.screens} screens of the CMI mobile app (AI market analytics) in light and dark themes, from Figma to the App Store and Google Play in ${f.cmi.release}; first working version in ${f.cmi.firstVersion}, ${f.cmi.users} registered users.`,
  release: `Took the CMI mobile app (AI market analytics) from first Figma screens to the App Store and Google Play in ${f.cmi.release} with a team of ${p.team} developers and designers; first working version in ${f.cmi.firstVersion}, ${f.cmi.users} registered users.`,
  api: "Connected the app's screens to the backend's REST API, later moved to GraphQL.",
  purchases: "Built the in-app purchase screens for credits and subscriptions with Apple and Google payments.",
  dataModel: "Created a new data model with the backend developer and put it into use: linked users, credit accounts and subscriptions instead of duplicated data.",
  review: `Reviewed other developers' screens and logic against Figma pixel by pixel, cutting design iterations from ${p.iterationsBefore} to ${p.iterationsAfter}.`,
  uxReviews: `Ran Figma UX reviews of every design before development, cutting iterations per design from ${p.iterationsBefore} to ${p.iterationsAfter}.`,
  backlog: "Owned the product side of the app, turning stakeholder and management requests into a prioritized backlog.",
  ranked: "Ranked ~100 pre-release reports by priority with an AI-assisted workflow, so the team fixed delayed and missing data first and postponed new charts.",
  builds: `Approved ${p.builds} test builds for release through TestFlight and Google Play testing.`,
  bugs: `Handled about half of ${p.bugReports} bug reports from ${p.testers} internal and external testers.`,
  shopify: "Reworked large parts of the company's Shopify website in theme code (Liquid, HTML, CSS, JavaScript): pages, animations and the store setup with products, collections and discounts.",
  shopifySpeed: `Raised desktop PageSpeed of that site from ${p.pageSpeedBefore} to ${p.pageSpeedAfter} and made its pages ${p.pageWeightCut} lighter by auditing what each page loaded and removing unused code and CSS.`,
  siteSpeed: `Raised desktop PageSpeed of the company's Shopify website from ${p.pageSpeedBefore} to ${p.pageSpeedAfter} and made its pages ${p.pageWeightCut} lighter by auditing what each page loaded and removing unused code and CSS.`,
  designSystem: "Co-proposed one shared design system for the company's future website, its social media posts and the AI fintech app.",
  react: "Planned the move of the company's web platform from FlutterFlow to React, agreed it with the company owner and started it with the team.",
  lead: `Led a team of ${p.team} developers and designers and worked directly with about ${p.colleagues} people across the company's units, including business, marketing and the CEO.`,
  units: `Worked directly with about ${p.colleagues} people across the company's units, including business, marketing and the CEO, to agree what the team builds next.`,
  pages: "Defined how product and affiliate pages of the company's web platform should work.",
  reports: `Cut the manager's reporting time by about ${p.reportingCut.replace("~", "")} with weekly progress reports.`,
  rampUp: `Cut new hires' ramp-up from ${p.rampBefore} to ${p.rampAfter.replace(" weeks", "")} with FlutterFlow tutorials, onboarding guides and hiring test tasks, and trained about ${p.interns.replace("~", "")} interns.`,
  // Freelance
  tools: `Cut the time of ${f.soutools.tasks} routine building tasks by ${f.soutools.timeSaved} with SouTools, my Java add-on with ${f.soutools.tools} tools and automatic updates through GitHub Actions, used by ${f.soutools.builders} builders.`,
  clients: `Ran projects for ${f.freelance.clients} clients worldwide, from requirements, scope, budget and timeline to delivery and revisions.`,
  stakeholders: "Managed external stakeholders, including creator teams on the official Minecraft Marketplace, studios behind MrBeast projects and server owners: agreed scope, deadlines and price in English.",
  store: "Acted as product owner for a regular client's store: advised what to build and how to present and price it; the client now sells mainly on this advice.",
};

/* ---------- Shared pieces ---------- */

const proceeditProduct: Job = {
  role: "Associate Product Owner",
  org: "Proceedit (fintech startup)",
  period: p.period,
  summary: `AI market analytics, ${p.place}. Product ownership of the mobile app.`,
  highlights: [b.release, b.backlog, b.uxReviews, b.units, b.ranked, b.reports, b.rampUp, b.builds, b.bugs, b.react, b.designSystem, b.pages, b.siteSpeed],
};

// The same work at Proceedit, told for a product engineering role.
const proceeditEngineer: Job = {
  role: "Product & Front-End Lead",
  org: "Proceedit (fintech startup)",
  period: p.period,
  summary: `AI market analytics, ${p.place}.`,
  highlights: [
    b.screens, b.backlog, b.lead, b.review, b.dataModel, b.api, b.purchases, b.ranked, b.react,
    b.siteSpeed, b.designSystem,
  ],
};

// For the full-stack page: the same years, step by step.
const proceeditDeveloper: Job = {
  role: "Full Stack Developer",
  org: "Proceedit (fintech startup)",
  period: p.period,
  summary: `AI market analytics, ${p.place}. From developer to leading the app team.`,
  roles: [
    {
      role: "Head of Application Unit",
      period: "Mar 2026 – Jun 2026",
      highlights: [
        b.lead,
        `Took the CMI app live on the App Store and Google Play in ${f.cmi.release}; it has ${f.cmi.users} registered users.`,
      ],
    },
    {
      role: "Frontend Supervisor",
      period: "Aug 2025 – Mar 2026",
      highlights: [
        `Led the front end of the CMI mobile app in Flutter and FlutterFlow with one other designer and two other developers, and reached the first working version in December 2025, ${f.cmi.firstVersion} after the start.`,
        "Created a new data model with the backend developer and put it into use: real users, credit accounts and subscriptions instead of duplicated data; the backend code was mostly theirs.",
        "Wrote usage docs and FlutterFlow tutorials so new interns could start on their own.",
      ],
    },
    {
      role: "Full Stack Developer",
      period: "Jan 2025 – Aug 2025",
      highlights: [
        "Worked on the design and front end of the company website, then on a second app that stopped when plans changed, and started a fuller company site and marketplace with the team.",
        "From June 2025 turned Figma designs into Flutter and FlutterFlow screens for iOS and Android when CMI development started.",
        "Taught interns to work with FlutterFlow.",
      ],
    },
  ],
  highlightsLabel: "Across the whole time",
  highlights: [
    b.screens, b.api, b.purchases, b.review, b.shopify, b.shopifySpeed, b.react, b.builds, b.bugs, b.rampUp,
    `Built the hiring and onboarding automation for the company as my bachelor's thesis (n8n, OpenAI, Gmail / Google Workspace, Jira): HR admin time per candidate ${f.hiring.before} → ${f.hiring.after} minutes.`,
  ],
};

const freelanceProduct: Job = {
  role: "Freelance Project Lead & Level Designer",
  org: "Self-employed",
  period: `${f.freelance.since} – Present`,
  summary: "Game maps and builds for clients worldwide. Every project is a small product.",
  highlights: [b.clients, b.stakeholders, b.store, b.tools],
};

const sayara: Job = {
  role: "Data Analyst",
  org: "Sayara International",
  period: "Apr 2023 – Oct 2023",
  summary: "Remote. Reports on narratives about the war in Ukraine, from media data.",
  highlights: ["Collected, cleaned and organized media data in Excel and YouScan and turned it into regular reports."],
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
    ["Quality", `${s.tests} automated tests on every push, PageSpeed ${s.pageSpeed} on desktop, ${s.pageSpeedMobile} on mobile`],
    ["Payments", "Live Stripe payments"],
  ],
};

const hiringMain: ProjectView = {
  slug: "onboarding-automation",
  flagship: true,
  line: "My bachelor's thesis, built for Proceedit: I found the slow part of hiring and automated the whole path from the first application email to the first working day in the team.",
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
    ["My part", "Many product ideas, design, front end, Google sign-in, onboarding, dashboard; profile and company-directory back end with RLS; company-data scraper"],
    ["Event", "Vibe Sprint 2026 (Startup Garage), Sep 2026"],
    ["Team", "Three people"],
    ["Result", `Working MVP in ${f.crossdesk.days} days, ${f.crossdesk.place} in our category`],
    ["After", "IGNITER pre-accelerator; paused now"],
  ],
};

const soutoolsMain: ProjectView = {
  slug: "soutools",
  line: "I saw a gap in my own building tools and made a product for it: an add-on for the Axiom editor with 12 tools.",
  rows: [
    ["Result", `${f.soutools.timeSaved} less time on ${f.soutools.tasks} routine building tasks; for example, ${f.soutools.taskBefore} → ${f.soutools.taskAfter}`],
    ["Users", `${f.soutools.builders} builders use it`],
    ["Next", "A public launch on Modrinth or a similar platform"],
  ],
};

const botcampusMain: ProjectView = {
  slug: "botcampus",
  line: "Part of SouCampus: a Discord bot that runs build orders from the first ticket to the client's review, so every order moves step by step in one place.",
  rows: [
    ["Flow", "Ticket → builder quotes → payment → delivery → review"],
    ["Result", `${f.botcampus.orders} orders handled through the bot`],
    ["Quality", `${f.botcampus.tests} automated tests; runs in Docker on my VPS`],
  ],
};

const websiteMain: ProjectView = {
  slug: "proceedit-website",
  line: "The company website on Shopify, made with the team: one shared design system, product and affiliate page logic, and a faster site.",
  rows: [
    ["Role", "Co-author: design system idea, page logic, front end"],
    ["Result", `Desktop PageSpeed ${p.pageSpeedBefore} → ${p.pageSpeedAfter}, page weight −${p.pageWeightCut}`],
  ],
};

/* ---------- The four pages ---------- */

const main: Variant = {
  id: "main",
  path: "/e",
  role: "Product & Software Engineer",
  description:
    "Product engineer with 1.5 years at a fintech startup: product decisions, design in Figma, front end and AI automation. Built and launched my own marketplace. Tallinn, EU Remote.",
  hero: {
    title: "Product & software engineer",
    subtitle: "I take products from idea to release: product decisions, design in Figma, front end and AI automation.",
    text: `Product Engineer with ${p.years} at a fintech startup, where I owned the product side of an AI analytics app and led its front end: ${p.screens} screens from Figma to the App Store and Google Play. Built and launched my own marketplace solo, growing it to ${s.visitors} organic visitors.`,
    spec: [
      ["Role", "Product & software engineer"],
      ["Based", location],
      ["Product", "Backlog, UX reviews, releases"],
      ["Build", "Figma, React, Next.js, AI"],
    ],
  },
  cvHref: "/Yevhenii_Stavytskyi_Product_Software_Engineer_CV.pdf",
  metrics: [
    { label: "Mobile app", value: p.screens, context: `Screens in an AI analytics app on the App Store and Google Play, ${f.cmi.users} users`, href: "/projects/cmi" },
    { label: "UX reviews", value: `${p.iterationsBefore} → ${p.iterationsAfter}`, context: "Design iterations per screen after Figma reviews", href: "/projects/cmi" },
    { label: "Own product", value: s.visitors, context: "Organic visitors to my marketplace in 6 months, no paid ads", href: "/soucampus" },
    { label: "Clients", value: f.freelance.clients, context: `Freelance clients worldwide since ${f.freelance.since}`, href: "#experience" },
    { label: "Automation", value: `${f.hiring.before} → ${f.hiring.after} min`, context: `HR admin time per candidate, −${f.hiring.cut}`, href: "/projects/onboarding-automation" },
    { label: "Quality", value: s.tests, context: `Automated tests on every push to my marketplace; PageSpeed ${s.pageSpeed} on desktop, ${s.pageSpeedMobile} on mobile`, href: "/soucampus" },
  ],
  sections: ["numbers", "experience", "projects", "skills", "how", "about", "builds", "activity", "outside", "recommendations"],
  titles: { how: "How I work", skills: "Skills" },
  projects: [
    {
      ...cmiProduct,
      line: "Continuous Market Insights: AI market analytics on a phone, made at Proceedit. I owned it on the product side, led the front end and built about half of its screens.",
      rows: cmiProduct.rows!.map(([k, v]): [string, string] => (k === "Role" ? [k, "Product & Front-End Lead"] : [k, v])),
    },
    soucampusMain,
    hiringMain,
    crossdeskMain,
    soutoolsMain,
    botcampusMain,
    websiteMain,
  ],
  experience: [
    proceeditEngineer,
    {
      role: "Founder & Product Engineer",
      org: "SouCampus Builds",
      period: `${s.since} – Present`,
      summary: "Marketplace and custom-build studio for game maps.",
      highlights: [b.offerBuilt, b.visitors, b.speed, b.tests, b.pay, b.orders, b.sellers],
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
      items: ["Roadmaps", "Product discovery", "User stories", "Backlog prioritization", "User testing", "A/B testing", "MVP scoping", "Release planning", "Presenting outcomes", "Agile and Scrum", "Jira", "Confluence", "Slack", "Notion", "Linear", "Google Analytics", "SQL", "SEO"],
    },
    {
      title: "Design",
      items: ["Figma", "Prototypes", "Design systems", "User flows", "Wireframes", "Onboarding and dashboards", "Mobile and responsive UI", "UI consistency reviews", "Accessibility", "Developer handoff", "UI QA"],
    },
    {
      title: "Engineering & AI",
      items: ["TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS", "Supabase", "PostgreSQL", "Stripe", "Webhooks", "REST APIs", "GraphQL", "Docker", "Vercel", "GitHub Actions", "Vitest", "FlutterFlow", "Flutter", "Claude Code", "n8n", "AI agents", "Java"],
    },
  ],
  about: [
    "I like both halves of a product: deciding what to build, and building it.",
    `I started with freelance client work in ${f.freelance.since}: briefs, budgets, deadlines and revisions with clients from many countries. In 2025 I joined Proceedit, a fintech startup, and grew from developer to owning the product side and the front end of its mobile app. In 2026 I launched my own marketplace and studio, SouCampus.`,
    "Now I'm looking for a role where I own a product and help build it, in Tallinn or remote in the EU.",
  ],
  contactText: "Looking for someone who can own a product and build it? Email is the fastest way to reach me.",
  index: false,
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
    text: `Product Owner with ${p.years} at a fintech startup and hands-on design and front-end skills. Led front-end delivery of a ${p.screens} screen AI analytics app from Figma to the App Store and Google Play, cutting design iterations from ${p.iterationsBefore} to ${p.iterationsAfter} through UX reviews. Launched my own marketplace solo and delivered projects for ${f.freelance.clients} freelance clients.`,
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
    { label: "Clients", value: f.freelance.clients, context: `Freelance clients worldwide since ${f.freelance.since}`, href: "#experience" },
    { label: "Automation", value: `${f.hiring.before} → ${f.hiring.after} min`, context: `HR admin time per candidate, −${f.hiring.cut}`, href: "/projects/onboarding-automation" },
  ],
  sections: ["numbers", "experience", "projects", "skills", "how", "about", "outside", "recommendations"],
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
        ["Payments", "Live Stripe payments"],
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
      highlights: [b.offerGrown, b.visitors, b.orders, b.sellers],
    },
    freelanceProduct,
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
      items: ["Roadmaps", "Product discovery", "User stories", "Backlog prioritization", "User testing", "A/B testing", "MVP scoping", "Release planning", "Presenting outcomes", "Agile and Scrum", "Jira", "Confluence", "Slack", "Notion", "Linear", "Google Analytics", "SQL", "SEO"],
    },
    {
      title: "UX & UI design",
      items: ["Figma", "Prototypes", "Design systems", "User flows", "Wireframes", "Onboarding and dashboards", "Mobile and responsive UI", "UI consistency reviews", "Accessibility", "Developer handoff", "UI QA"],
    },
    {
      title: "Technical & AI",
      items: ["Claude Code", "n8n", "AI agents", "TypeScript", "React", "Next.js", "Supabase", "SQL", "Stripe", "REST APIs", "FlutterFlow", "Shopify", "Git", "Java"],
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
    text: `Full-stack developer with ${p.years} at a fintech startup, where I built about ${p.screensOwn.replace("~", "")} screens of a mobile app now on the App Store and Google Play and connected them to a REST API. I built and run my own marketplace end to end with Next.js, TypeScript, PostgreSQL and Stripe: ${f.testsTotal} automated tests in CI, PageSpeed ${s.pageSpeed} on desktop and ${s.pageSpeedMobile} on mobile.`,
    spec: [
      ["Role", "Full-stack developer"],
      ["Based", location],
      ["In production", "TypeScript, React, Next.js, PostgreSQL"],
      ["Learning", "Java, Spring Boot"],
    ],
  },
  cvHref: "/Yevhenii_Stavytskyi_Full_Stack_Developer_CV.pdf",
  metrics: [
    { label: "Tests", value: s.tests, context: "Automated tests in CI on every push to SouCampus", href: "/soucampus" },
    { label: "Speed", value: `${s.pageSpeed} / ${s.pageSpeedMobile}`, context: `PageSpeed on SouCampus, desktop / mobile; SEO ${s.seo}`, href: "/soucampus" },
    { label: "Discord bot", value: f.botcampus.tests, context: "Automated tests in BotCampus, which runs orders in Docker on my VPS", href: "/projects/botcampus" },
    { label: "Mobile app", value: p.screensOwn, context: `Screens I built myself in Flutter, out of ${p.screens}; on both stores, ${f.cmi.users} users`, href: "/projects/cmi" },
    { label: "Hackathon", value: `${f.crossdesk.days} days`, context: "From idea to a working MVP in a team of three", href: "/projects/crossdesk" },
    { label: "Automation", value: `${f.hiring.before} → ${f.hiring.after} min`, context: "HR admin time per candidate with my n8n workflow", href: "/projects/onboarding-automation" },
  ],
  sections: ["numbers", "experience", "projects", "stack", "how", "activity", "builds", "about", "outside", "recommendations"],
  titles: { how: "How I build" },
  projects: [
    {
      slug: "soucampus",
      flagship: true,
      rows: site.projects
        .find((x) => x.slug === "soucampus")!
        .rows.map(([k, v]): [string, string] => (k === "Role" ? [k, "Full-Stack Developer (own product)"] : [k, v])),
    },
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
      role: "Full-Stack Developer (own product)",
      org: "SouCampus Builds",
      period: `${s.since} – Present`,
      summary: "Marketplace and custom-build studio for game maps, built alone from the database to production.",
      highlights: [b.built, b.data, b.pay, b.speed, b.tests, b.visitors, b.discord, b.auth, b.uploads, b.realtime],
    },
    proceeditDeveloper,
    {
      role: "Freelance Level Designer & Tool Developer",
      org: "Self-employed",
      period: `${f.freelance.since} – Present`,
      summary: `Maps and builds for ${f.freelance.clients} clients worldwide; first paid build in ${f.freelance.since}.`,
      highlights: [
        b.tools,
        `Built maps and structures for ${f.freelance.clients} clients worldwide: server owners such as Luckycraft, GuardiumMC, RamboMC, BreadBuilds and AstroSMP, creator teams that publish on the official Minecraft Marketplace (Microsoft) and studios behind MrBeast projects.`,
        "Agreed requirements, scope, budget and timeline with each client in English, then took every project from concept to delivery and revisions.",
      ],
    },
    sayara,
  ],
  how: [
    { title: "Access rules in the database", text: "On SouCampus and Crossdesk the database itself decides who reads and changes each row (row-level security), not only the front end." },
    { title: "Tests on every push", text: `${s.tests} automated tests on SouCampus and ${f.botcampus.tests} on BotCampus, ${f.testsTotal} across my projects, run in GitHub Actions on every push.` },
    { title: "Fail closed", text: "If the file scanner is down, an upload is rejected rather than quietly let through. A double click in the bot cannot confirm a payment twice." },
    { title: "Measure after release", text: `I check PageSpeed and SEO after each release: SouCampus has ${s.pageSpeed} on desktop, ${s.pageSpeedMobile} on mobile and ${s.seo} for SEO.` },
  ],
  about: [
    "I got my first paid Minecraft build in 2018, and years of briefs, deadlines and revisions taught me to deliver what the client actually asked for.",
    "Since 2025 I do the same with software: I led the front end of a mobile app that shipped to both stores at Proceedit, and I build a marketplace with payments and database-level access control on my own.",
    "Now I'm looking for a developer role where I build and ship real products, in Tallinn or remote in the EU.",
  ],
  contactText: "Hiring a developer? Email is the fastest way to reach me.",
  index: false,
};

/** Bullets, titles and skills follow the support CV of 22.12.2026. */
const support: Variant = {
  id: "support",
  path: "/s",
  role: "Technical & Customer Support Specialist",
  description: `Technical and customer support specialist: ${f.freelance.years} years of working with clients, ticket handling, bug reports, logs and databases. Tallinn, EU Remote.`,
  hero: {
    title: "Technical & customer support specialist",
    subtitle: `${f.freelance.years} years of working with clients. I find the technical cause of a problem myself.`,
    text: `I have worked with ${f.freelance.clients} clients worldwide and as a manager in ${f.freelance.studios} Minecraft studios. At a fintech startup I handled about half of ${p.bugReports} bug reports for a mobile app. I also built and run my own online shop, so I can follow a problem from the customer's message to the logs and the database.`,
    spec: [
      ["Role", "Technical & customer support"],
      ["Based", location],
      ["Support", "Tickets, chat, bug reports, guides"],
      ["Technical", "Logs, SQL, REST APIs, DevTools"],
    ],
  },
  cvHref: "/Yevhenii_Stavytskyi_Technical_Customer_Support_CV.pdf",
  metrics: [
    { label: "Clients", value: f.freelance.clients, context: `Clients worldwide since ${f.freelance.since}, all in English`, href: "#experience" },
    { label: "Reply time", value: f.freelance.replyTime, context: "Average time to answer a client's message", href: "#experience" },
    { label: "Studios", value: f.freelance.studios, context: "Minecraft studios where I worked as a manager, my own included", href: "#experience" },
    { label: "Bug reports", value: "About half", context: `Of ${p.bugReports} bug reports from ${p.testers} testers of a mobile app, handled by me`, href: "/projects/cmi" },
    { label: "Testing", value: p.builds, context: "Builds tested and approved on iOS and Android before release", href: "/projects/cmi" },
    { label: "Training", value: `${p.rampBefore.replace(" weeks", "")} → ${p.rampAfter}`, context: `Ramp-up of new hires with my guides; about ${p.interns.replace("~", "")} interns trained`, href: "#experience" },
    { label: "Automation", value: `${f.hiring.before} → ${f.hiring.after} min`, context: "HR time per candidate, in testing", href: "/projects/onboarding-automation" },
  ],
  sections: ["numbers", "experience", "projects", "skills", "how", "about"],
  titles: { how: "How I work", skills: "Skills" },
  projects: [
    {
      slug: "botcampus",
      flagship: true,
      line: "A ticket system in Discord. It takes each custom order from the first ticket to the client's review.",
      rows: [
        ["My part", "Built it alone and run it on my own server"],
        ["Flow", "Ticket → order form → builder quotes → client picks a builder → payment confirmed → delivery → review"],
        ["Status", "Every ticket has one clear status"],
        ["Access", "Each button checks who pressed it: the client of this ticket or a manager"],
        ["Result", `${f.botcampus.orders} orders handled through the bot so far`],
      ],
    },
    {
      slug: "soucampus",
      flagship: true,
      line: "My own online shop for game maps. I built it alone and support its customers myself.",
      rows: [
        ["Role", "Founder & Customer Support"],
        ["Support", "Questions about orders, sign-in, payments, downloads and delivery"],
        ["Accounts", "Email, Google and Discord sign-in; two-step verification for admins"],
        ["Payments", "Live Stripe payments; a signed webhook records each order"],
        ["Refunds", "Refunds and disputes handled through Stripe"],
        ["Result", `${s.orderClients} custom-order clients, ${s.mapSales} direct map sales`],
      ],
    },
    {
      slug: "onboarding-automation",
      line: "My bachelor's thesis, built for Proceedit: a workflow that takes a candidate from the first application email to the first working day in the team.",
      rows: [
        ["Problem", "HR handled every candidate by hand across email, a shared sheet and Jira"],
        ["Result", `HR time per candidate ${f.hiring.before} → ${f.hiring.after} minutes in testing`],
        ["Built with", "n8n, OpenAI, Gmail, Calendar, Drive, Sheets, Jira"],
      ],
    },
    {
      slug: "cmi",
      line: "Continuous Market Insights: AI market analytics on a phone, made at Proceedit. I tested the builds and handled bug reports.",
      rows: [
        ["Testing", `${p.builds} builds tested and approved on iOS and Android`],
        ["Bug reports", `About half of ${p.bugReports} reports from ${p.testers} internal and external testers`],
        ["Priorities", "Set in Jira: I fixed bugs and passed the rest to the right developer"],
        ["Shipped", `App Store and Google Play, ${f.cmi.release}`],
      ],
    },
  ],
  experience: [
    {
      role: "Client & Project Manager",
      org: "Minecraft Studios and Freelance",
      period: `${f.freelance.since} – Present`,
      summary: "Game maps and builds for clients worldwide.",
      highlights: [
        `Worked with ${f.freelance.clients} clients worldwide in English: found out what each one needed, agreed scope, price, discounts and deadlines, and stayed in touch until delivery and revisions.`,
        `Answered client messages in ${f.freelance.replyTime.replace("~", "about ")} on average, on a flexible schedule without fixed shifts.`,
        `Worked as a manager in ${f.freelance.studios} Minecraft studios, including my own: managed client tickets, negotiated with customers and kept orders on deadline.`,
        "Solved problems with unhappy clients calmly in chat, by finding out what was wrong and agreeing on a fix.",
        "Worked with demanding customers, including creator teams on the official Minecraft Marketplace, studios behind MrBeast projects and server owners.",
        "Advised a regular client on their store: what to sell and how to present and price it; the client now sells mainly on this advice.",
      ],
    },
    {
      role: "Founder & Customer Support",
      org: "SouCampus Builds",
      period: `${s.since} – Present`,
      summary: "My own online shop for game maps.",
      highlights: [
        "Support the shop's customers myself: questions about orders, sign-in, payments, downloads and delivery.",
        "Built a Discord ticket system that takes each custom order from the first ticket and builder quotes to delivery and the client's review.",
        `Grew the shop to ${s.visitors} visitors in 6 months with organic traffic only, plus ${s.orderClients} custom-order clients and ${s.mapSales} direct map sales.`,
        "Take live payments with Stripe Checkout: a signed webhook records each order and handles refunds and disputes.",
        "Find the cause of technical problems in server logs, browser DevTools and the PostgreSQL database, and fix them myself.",
        "Keep documentation of how the shop works, with a log of problems found and decisions made.",
        "Set up user roles and access rights on the site and the Discord server, with email, Google and Discord sign-in and two-step verification for admins.",
      ],
    },
    {
      role: "Head of Application Unit",
      org: "Proceedit (fintech startup)",
      period: p.period,
      summary: `AI market analytics, ${p.place}.`,
      highlights: [
        `Handled about half of ${p.bugReports} bug reports from ${p.testers} internal and external testers of the CMI mobile app (AI market analytics): set the priority in Jira, fixed bugs and passed the rest to the right developer.`,
        b.ranked,
        `Tested and approved ${p.builds} builds on iOS and Android through TestFlight and Google Play testing before release.`,
        `Wrote onboarding guides, tutorials and Confluence instructions and trained about ${p.interns.replace("~", "")} interns, cutting new hires' ramp-up from ${p.rampBefore} to ${p.rampAfter.replace(" weeks", "")}.`,
        b.lead,
        "Connected the app's screens to the backend's REST API and checked how each call worked.",
        "Set up the company's Shopify store: products, collections, discounts and connected apps.",
        b.reports,
      ],
    },
    sayara,
  ],
  how: [
    { title: "Understand what the client needs", text: `I ask questions first, then agree on the fix, the price and the deadline. That is how I have worked with ${f.freelance.clients} clients, unhappy ones too: calmly, in chat.` },
    { title: "Find the cause", text: "When something breaks in my shop, I check the server logs, the browser DevTools and the PostgreSQL database until I see the real cause. Then I fix it." },
    { title: "Set the priority and pass it on", text: "At Proceedit I set the priority of each bug in Jira, fixed bugs myself and passed the rest to the right developer. Delayed and missing data came first, new charts later." },
    { title: "Write it down", text: `I turn answers into guides. At Proceedit my guides and Confluence instructions cut ramp-up from ${p.rampBefore} to ${p.rampAfter.replace(" weeks", "")}. In my shop I keep a log of problems found and decisions made.` },
  ],
  // Only what the support CV lists.
  skills: [
    { title: "Support", items: ["Ticket handling", "Chat support", "Troubleshooting", "Bug reports", "Prioritization", "Escalation", "Refunds", "User guides"] },
    { title: "Tools", items: ["Jira", "Confluence", "Slack", "Notion", "Linear", "Discord tickets", "Microsoft Teams", "Google Workspace", "Excel", "Stripe", "Shopify"] },
    { title: "Technical", items: ["REST APIs", "JSON", "Webhooks", "SQL", "PostgreSQL", "Logs", "Browser DevTools", "Python", "Linux", "Docker", "Git", "OAuth"] },
  ],
  about: [
    "I like to solve a client's problem to the end: hear the person, find the cause, fix it.",
    `I have worked with clients since ${f.freelance.since}: tickets, terms, deadlines and revisions, all in English. At Proceedit, a fintech startup, I handled bug reports, tested builds and wrote guides for the team. In 2026 I opened my own online shop, SouCampus, and I support its customers myself.`,
    "Now I'm looking for a technical or customer support role, in Tallinn or remote in the EU.",
  ],
  // C1 on this page only (owner, 22.12.2026); the other pages keep B2.
  languages: site.languages.map((l) => (l.name === "English" ? { ...l, level: "C1" } : l)),
  contactText: "Looking for someone for technical or customer support? Email is the fastest way to reach me.",
  index: false,
};

export const variants: Record<VariantId, Variant> = { main, product, engineering, support };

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
