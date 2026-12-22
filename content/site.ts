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
  /** daily = every day in current work; core = used in real work; familiar = learning or know a little. */
  level: "daily" | "core" | "familiar";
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
  cvHref: "/Yevhenii_Stavytskyi_Product_Software_Engineer_CV.pdf",

  // Hero, numbers, header links and the About text are per home page: content/variants.ts.

  projects: [
    {
      slug: "soucampus",
      title: "SouCampus",
      flagship: true,
      line: "A marketplace and studio site for Minecraft builds. I build it alone, from the database to production.",
      rows: [
        ["Role", "Founder; designed and built it alone"],
        ["Period", "Jun 2026 – present"],
        ["Stack", "Next.js, TypeScript, Supabase (PostgreSQL, RLS), Stripe, Vercel"],
        ["Checked", "Security audit: RLS policies, Stripe webhook signatures, file uploads"],
        ["Tests", "450+ automated tests in CI on every push"],
        ["Speed", "PageSpeed 100 on desktop, 99 on mobile, SEO 100"],
        ["Payments", "Live Stripe payments"],
        ["Result", "9 custom-order clients, 5 maps sold directly"],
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
        "Java",
        "Docker",
      ],
      link: { label: "soucampus.online", href: "https://soucampus.online" },
      caseStudy: "/soucampus",
      // Screen recording of the live site: landing → portfolio → marketplace.
      media: {
        kind: "video",
        src: "/projects/soucampus-hd.mp4",
        poster: "/projects/soucampus-hd-poster.webp",
        alt: "Screen recording in dark mode: the SouCampus home page and its recent projects, then the portfolio carousel",
      },
    },
    {
      slug: "cmi",
      title: "CMI mobile app",
      flagship: true,
      // What CMI is: from its App Store / Google Play listing and proceedit.shop.
      line: "Continuous Market Insights: market analytics on a phone, made at Proceedit. I led the front end, built about half of its screens and created a new data model with the backend developer.",
      rows: [
        ["Role", "Design and front end; database design with the backend developer"],
        ["Period", "From June 2025"],
        ["Stack", "Flutter, FlutterFlow"],
        ["Team", "7 developers and designers"],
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
        ["My part", "Many product ideas, design, front end, Google sign-in, onboarding, dashboard; profile and company-directory back end with RLS; company-data scraper"],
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
      line: "My bachelor's thesis, built for Proceedit: n8n takes a candidate the whole way from the first application email to the first working day in the team.",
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
        ["Website", "Linked with soucampus.online: new maps are posted to Discord, and the site knows who is on the server"],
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
        ["What", "12 tools for shaping landscape"],
        ["Platform", "Java add-on for the Axiom editor (Fabric)"],
        ["Releases", "Built and released through GitHub Actions, with auto-update"],
        ["Stack", "Java 21, Fabric, Axiom API, GitHub Actions"],
        ["Result", "80%+ less time on 15 routine building tasks; for example, 30 minutes → 2"],
        ["Users", "10 builders use it"],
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
        ["Checked", "40+ JUnit tests"],
        ["Rule", "If the service is down, the file is rejected, not let through"],
        ["Status", "Live: runs in Docker on my VPS since November 2026"],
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
      alt: "Screen recording: the soucampus.online portfolio in dark mode, from the favourites carousel down through the builds",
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
        "Customers pay through Stripe; payouts to other sellers are being set up.",
        "Ran a security audit before the relaunch: row-level security policies, Stripe webhook signatures and file uploads.",
        "450+ automated tests run in CI on every push.",
        "PageSpeed 100 on desktop, 99 on mobile and 100 for SEO in production.",
        "9 custom-order clients in the first 6 months; 5 maps sold directly.",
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
            "Led a team of 7 developers and designers and worked directly with about 15 people across the company's units.",
            "Took the CMI app live on the App Store and Google Play in March 2026; it reached about 200 registered users.",
            "Worked every day with designers, developers, business, marketing and the CEO to agree what the team builds next.",
          ],
        },
        {
          role: "Frontend Supervisor",
          period: "Aug 2025 – Mar 2026",
          highlights: [
            "Led the front end of the CMI mobile app in Flutter and FlutterFlow with one other designer and two other developers, and reached the first working version in December 2025, 6 months after the start.",
            "Created a new data model with the backend developer and put it into use: real users, credit accounts and subscriptions instead of duplicated data; the backend code was mostly theirs.",
            "Wrote usage docs and FlutterFlow tutorials so new interns could start on their own.",
            "Reworked many sections of the company website for legal compliance in August and September 2025.",
          ],
        },
        {
          role: "Full Stack Developer",
          period: "Jan 2025 – Aug 2025",
          highlights: [
            "From June 2025 turned Figma designs into Flutter and FlutterFlow screens for iOS and Android when CMI development started.",
            "Before CMI, worked on the design and front end of another company website and on a second app that stopped when plans changed.",
            "Taught interns to work with FlutterFlow.",
          ],
        },
      ],
      // TODO: move each line under the right position once the dates are known.
      highlightsLabel: "Across the whole time",
      highlights: [
        "Designed and built about 50 of the CMI app's 100+ screens, in light and dark themes.",
        "Ran Figma UX reviews of every design: iterations per design went from 4-5 to 1-2.",
        "Approved 50+ builds through TestFlight and Google Play testing and handled about half of 100+ bug reports from 30 internal and external testers.",
        "Co-authored the company website on Shopify (Liquid) and made it faster: desktop PageSpeed 70 → 88, pages 40% lighter.",
        "Created hiring test tasks and onboarding guides that cut new hires' ramp-up from 3 weeks to 2, and trained about 15 interns.",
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
      highlights: ["Collected, cleaned and organized media data in Excel and YouScan and turned it into regular reports."],
      tech: ["YouScan", "Excel", "Word"],
    },
    {
      role: "Freelance Minecraft Level Designer & Tool Developer",
      org: "Self-employed",
      period: "2018 – Present",
      summary: "Maps and structures for 103 clients worldwide; first paid build in 2018.",
      // TODO: confirm/extend: pricing & scoping orders, deadlines, leading other builders, Discord community.
      highlights: [
        "English has been my working language with clients since 2018.",
        "Built for servers including Luckycraft, GuardiumMC, RamboMC, BreadBuilds and AstroSMP.",
        "As a contract builder for a studio: builds for MrBeast projects and Minecraft Marketplace partners.",
      ],
      tech: ["Level design", "Multiplayer servers", "Client support", "Ticket handling", "Client communication (English)", "TikTok", "Content creation"],
    },
  ] satisfies Job[] as Job[],

  // The stack block on the full-stack page (/f), three honest levels. The
  // full list with notes is on /tech-stack (`tech` and `skillLevels` below).
  stack: [
    {
      level: "Every day",
      note: "SouCampus, freelance work and this site",
      items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Supabase", "PostgreSQL", "Vercel", "Git", "Claude Code", "Figma", "Design systems", "Mobile and responsive UI", "UI consistency reviews"],
    },
    {
      level: "Used in projects",
      note: "Built something real with it",
      items: ["Node.js", "Stripe", "Webhooks", "OAuth", "REST APIs", "SQL", "SQLite", "Vitest", "ESLint", "GitHub Actions", "Docker", "Linux VPS", "Security audits", "Accessibility", "Motion", "FlutterFlow", "Shopify", "n8n", "AI agents", "GraphQL", "MySQL", "Python", "Jira", "Slack", "Notion", "Linear"],
    },
    {
      level: "Learning, or know a little",
      note: "Java and Spring Boot since October 2026",
      items: ["Java", "Spring Boot", "Kubernetes", "FastAPI"],
    },
  ],

  // Technologies and skills, grouped as on the /tech-stack page. Every skill
  // named on a home page or in a CV belongs in one of these groups. Icons:
  // components/TechIcon.tsx (simple-icons for brands, Phosphor for the rest).
  tech: [
    {
      category: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Tailwind CSS", "Motion", "Accessibility"],
    },
    {
      category: "Backend & Languages",
      items: ["Node.js", "REST APIs", "JSON", "Webhooks", "OAuth", "GraphQL", "Stripe", "Java", "Spring Boot", "Python", "FastAPI", "PHP", "C#", "C++"],
    },
    {
      category: "Databases",
      items: ["Supabase", "PostgreSQL", "SQL", "MySQL", "SQLite"],
    },
    { category: "Mobile", items: ["FlutterFlow", "Flutter", "Firebase", "Google Play", "App Store"] },
    {
      category: "Testing & Quality",
      items: ["Vitest", "ESLint", "Security audits", "UI QA"],
    },
    {
      category: "AI & Automation",
      // Claude Code is the tool I use; model APIs stay on the projects that use them.
      items: ["Claude Code", "n8n", "AI agents", "Make.com"],
    },
    {
      category: "Product & Delivery",
      items: ["Roadmaps", "Product discovery", "User stories", "Backlog prioritization", "User testing", "A/B testing", "MVP scoping", "Release planning", "Presenting outcomes", "Agile and Scrum", "Jira", "Confluence", "Slack", "Notion", "Linear", "Microsoft Teams", "Team leadership", "Stakeholder coordination"],
    },
    {
      category: "UX & UI Design",
      items: ["Figma", "Prototypes", "Design systems", "User flows", "Wireframes", "Onboarding and dashboards", "Mobile and responsive UI", "UI consistency reviews", "Developer handoff", "Canva", "Lottie", "Rive", "Spline"],
    },
    {
      category: "CMS & Marketing",
      items: ["Shopify", "Shopify Metaobjects", "Liquid", "PageFly", "SEO", "Google Analytics"],
    },
    {
      category: "Workspace & Data",
      items: ["Google Sheets", "Gmail", "Google Calendar", "Google Drive", "Excel", "PowerPoint", "Word", "YouScan"],
    },
    {
      category: "Clients & Support",
      items: ["Client communication (English)", "Client support", "Ticket handling", "Discord tickets", "Chat support", "Troubleshooting", "Bug reports", "Prioritization", "Escalation", "Refunds", "User guides"],
    },
    {
      category: "Games & Content",
      items: ["Level design", "Multiplayer servers", "Fabric", "TikTok", "Content creation"],
    },
    {
      category: "Tools & Deployment",
      items: ["Git", "GitHub", "GitHub Actions", "npm", "Docker", "Linux VPS", "Logs", "Browser DevTools", "Kubernetes", "PowerShell", "Vercel"],
    },
  ] satisfies TechGroup[] as TechGroup[],

  // How well each skill is known. Chips are styled by level and show `note`
  // as a tooltip. Names missing here render as plain chips.
  //   daily    = every day in current work (SouCampus, freelance, this site)
  //   core     = used in real work, not every day now
  //   familiar = learning, learned earlier or know a little
  skillLevels: {
    // Every day
    TypeScript: { level: "daily", note: "Every day: SouCampus, Crossdesk and this site" },
    JavaScript: { level: "daily", note: "Every web project, plus custom logic in n8n" },
    HTML: { level: "daily", note: "Every web project; refactored legacy markup at Proceedit" },
    CSS: { level: "daily", note: "Every web project; refactored legacy styles at Proceedit" },
    React: { level: "daily", note: "SouCampus, Crossdesk and this site" },
    "Next.js": { level: "daily", note: "SouCampus, Crossdesk and this site (App Router)" },
    "Tailwind CSS": { level: "daily", note: "Styling in all my current web projects" },
    Supabase: { level: "daily", note: "Auth, database and row-level security in SouCampus and Crossdesk" },
    "Supabase (PostgreSQL)": { level: "daily", note: "Auth, database and row-level security in SouCampus" },
    PostgreSQL: { level: "daily", note: "Through Supabase in SouCampus and Crossdesk" },
    Vercel: { level: "daily", note: "Deploys SouCampus, Crossdesk and this site" },
    Git: { level: "daily", note: "Every project" },
    GitHub: { level: "daily", note: "Every project; team workflow on Crossdesk" },
    npm: { level: "daily", note: "Every JavaScript project" },
    "Claude Code": { level: "daily", note: "Every day: SouCampus, SouTools, this site and my other projects" },
    Figma: { level: "daily", note: "Prototypes, components and design systems: from the CMI app to SouCampus" },
    Prototypes: { level: "daily", note: "Clickable Figma prototypes before a feature is built" },
    "Design systems": { level: "daily", note: "Shared design system for the Proceedit site and app; my own on SouCampus and this site" },
    "User flows": { level: "daily", note: "A new feature starts as a flow in Figma" },
    "Mobile and responsive UI": { level: "daily", note: "CMI screens for iOS and Android; every page of SouCampus" },
    "UI consistency reviews": { level: "daily", note: "Every CMI screen checked by hand; UX reviews cut iterations per design from 4-5 to 1-2" },
    "Level design": { level: "daily", note: "Minecraft maps and builds for clients since 2018" },
    "Client communication (English)": { level: "daily", note: "Requirements, scope, budget and deadlines with clients from many countries" },
    // Used in real work
    "Node.js": { level: "core", note: "Server side of SouCampus and Crossdesk; BotCampus" },
    Motion: { level: "core", note: "Animations on SouCampus and this site" },
    Stripe: { level: "core", note: "Live payments and webhooks on SouCampus" },
    Webhooks: { level: "core", note: "Stripe webhooks with signature checks on SouCampus; signed requests between BotCampus and the site" },
    OAuth: { level: "core", note: "Google and Discord sign-in on SouCampus; Google sign-in in Crossdesk" },
    "REST APIs": { level: "core", note: "SouCampus back end; integrations in n8n" },
    SQL: { level: "core", note: "Queries and access policies in Supabase (PostgreSQL)" },
    SQLite: { level: "core", note: "The database of BotCampus, my Discord bot" },
    Vitest: { level: "core", note: "450+ tests on SouCampus run on every push" },
    ESLint: { level: "core", note: "Lint checks in my TypeScript projects" },
    "GitHub Actions": { level: "core", note: "CI on every push: 450+ tests on SouCampus, 200+ on BotCampus; SouTools releases" },
    Docker: { level: "core", note: "BotCampus and the SouCampus file scanner run in Docker on my VPS" },
    "Linux VPS": { level: "core", note: "My own server: BotCampus and the file scanner" },
    "Security audits": { level: "core", note: "Before the SouCampus relaunch: RLS policies, Stripe webhook signatures, file uploads" },
    Accessibility: { level: "core", note: "Contrast, focus and labels on SouCampus and this site" },
    FlutterFlow: { level: "core", note: "Most of my CMI screens at Proceedit, from Jun 2025" },
    Shopify: { level: "core", note: "Proceedit corporate website" },
    n8n: { level: "core", note: "My bachelor's thesis and automations at Proceedit" },
    "AI agents": { level: "core", note: "The AI step that reads job applications in my n8n thesis" },
    Jira: { level: "core", note: "Delivery tracking at Proceedit; Jira accounts in my n8n thesis" },
    Confluence: { level: "core", note: "Team documentation" },
    "Google Analytics": { level: "core", note: "Set up and used on SouCampus" },
    SEO: { level: "core", note: "SEO and AI-search optimization on SouCampus; content and code on the Proceedit site" },
    "Google Play": { level: "core", note: "Published the CMI app" },
    "App Store": { level: "core", note: "Published the CMI app" },
    Roadmaps: { level: "core", note: "The SouCampus roadmap; what the CMI team builds next, with management" },
    "Product discovery": { level: "core", note: "Before SouCampus: compared prices and sales on other map platforms" },
    "User stories": { level: "core", note: "The CMI backlog at Proceedit" },
    "Backlog prioritization": { level: "core", note: "Stakeholder and management requests into one CMI backlog" },
    "User testing": { level: "core", note: "30 internal and external testers on CMI builds" },
    "MVP scoping": { level: "core", note: "Crossdesk MVP in 2 days; the first SouCampus release" },
    "Release planning": { level: "core", note: "50+ CMI builds through TestFlight and Google Play testing" },
    "Presenting outcomes": { level: "core", note: "Weekly progress reports at Proceedit" },
    "Agile and Scrum": { level: "core", note: "How the CMI team worked at Proceedit" },
    Wireframes: { level: "core", note: "First sketches of new screens before the Figma design" },
    "Onboarding and dashboards": { level: "core", note: "Onboarding and dashboard in Crossdesk; the creator dashboard on SouCampus" },
    "Developer handoff": { level: "core", note: "From Figma to the developers on the CMI team" },
    "UI QA": { level: "core", note: "Built screens checked against the design before release" },
    "Google Sheets": { level: "core", note: "The data layer of my n8n onboarding system" },
    Gmail: { level: "core", note: "Triggers and emails in my n8n onboarding system" },
    "Google Calendar": { level: "core", note: "Automatic interview booking in my n8n onboarding system" },
    "Google Drive": { level: "core", note: "Contracts and access sharing in my n8n onboarding system" },
    "Team leadership": { level: "core", note: "Led a team of 7 developers and designers at Proceedit" },
    "Stakeholder coordination": { level: "core", note: "Daily work with designers, developers, business, marketing and the CEO at Proceedit" },
    "Client support": { level: "core", note: "Years of Minecraft client work, from request to delivery" },
    "Ticket handling": { level: "core", note: "Client requests and revisions through tickets" },
    "Multiplayer servers": { level: "core", note: "Builds for Luckycraft, GuardiumMC, RamboMC, AstroSMP and more" },
    TikTok: { level: "core", note: "Grew @soucampus to 1.8K followers and 168K likes" },
    "Content creation": { level: "core", note: "52 build videos on @soucampus" },
    Python: { level: "core", note: "TutorWeb, SouTools and college projects" },
    GraphQL: { level: "core", note: "The CMI app's API; also through Supabase" },
    MySQL: { level: "core", note: "Used in one of my projects; PostgreSQL is my main database" },
    Excel: { level: "core", note: "Formulas and charts; media data at Sayara International" },
    Slack: { level: "core", note: "Team communication at work" },
    Notion: { level: "core", note: "Work with clients, and a little at work" },
    Linear: { level: "core", note: "Tasks at work" },
    "Microsoft Teams": { level: "core", note: "Calls at university" },
    "Google Workspace": { level: "core", note: "Gmail, Sheets, Calendar and Drive in my n8n onboarding system" },
    JSON: { level: "core", note: "API data on SouCampus and in the CMI app" },
    Linux: { level: "core", note: "My own server: BotCampus and the file scanner" },
    "A/B testing": { level: "core", note: "A/B tests at Proceedit" },
    "Discord tickets": { level: "core", note: "BotCampus, my ticket system for SouCampus orders" },
    "Chat support": { level: "core", note: "Client messages answered in about 1 hour on average" },
    Troubleshooting: { level: "core", note: "From a customer's message to the logs and the database on SouCampus" },
    "Bug reports": { level: "core", note: "About half of 100+ reports on the CMI app" },
    Prioritization: { level: "core", note: "Bug priorities in Jira on the CMI app" },
    Escalation: { level: "core", note: "CMI bugs passed to the right developer" },
    Refunds: { level: "core", note: "Stripe refunds and disputes on SouCampus" },
    "User guides": { level: "core", note: "Onboarding guides, tutorials and Confluence instructions at Proceedit" },
    Logs: { level: "core", note: "Server logs on SouCampus and BotCampus" },
    "Browser DevTools": { level: "core", note: "Finding the cause of problems on SouCampus" },
    // Learning, learned earlier or know a little
    Flutter: { level: "familiar", note: "The CMI app is Flutter; I worked mostly in FlutterFlow" },
    FastAPI: { level: "familiar", note: "Know a little: TutorWeb and college projects" },
    PHP: { level: "familiar", note: "Learned earlier; not used in recent projects" },
    "C#": { level: "familiar", note: "University course" },
    "C++": { level: "familiar", note: "Learned earlier; not used in recent projects" },
    "Vue.js": { level: "familiar", note: "Tried it; React is my main framework" },
    Kubernetes: { level: "familiar", note: "Learning now" },
    Java: { level: "familiar", note: "Learning since October 2026; SouTools and the SouCampus file scanner are in Java" },
    "Spring Boot": { level: "familiar", note: "Learning since October 2026; the SouCampus file scanner is built on it" },
    "Make.com": { level: "familiar", note: "Evaluated against n8n and Zapier in my thesis" },
    Zod: { level: "familiar", note: "Seen in Crossdesk: my teammates used it, I only touched it a little" },
    Firebase: { level: "familiar", note: "Push notifications and sign-in in the CMI app; a colleague built them, I worked on the screens around them" },
    Liquid: { level: "familiar", note: "Shopify theme work on the Proceedit site" },
    PageFly: { level: "familiar", note: "Page builder on the Proceedit site" },
    Lottie: { level: "familiar", note: "Explored for animations on the Proceedit site" },
    Rive: { level: "familiar", note: "Explored for animations on the Proceedit site" },
    Spline: { level: "familiar", note: "Built a 3D model for the Proceedit site" },
    YouScan: { level: "familiar", note: "Media analysis at Sayara International, 2023" },
    Fabric: { level: "familiar", note: "The Minecraft mod loader SouTools runs on" },
    PowerShell: { level: "familiar", note: "The Windows auto-update task of SouTools" },
    "Shopify Metaobjects": { level: "familiar", note: "Structured content on the Proceedit site" },
    Canva: { level: "familiar", note: "Quick graphics and presentations" },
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
        { label: "Checked", value: "200+ automated tests, CI" },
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
            "A manager can also take an order without quotes. After delivery the client has two days to post a review in the reviews channel, and gets a link to Trustpilot.",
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
              title: "A signed link with the website",
              text: "Every two minutes the bot tells soucampus.online who is on the Discord server, and people who linked their account get the Verified role and the free maps. Every request is signed and has a time stamp, so nobody can fake it or send it again.",
            },
          ],
        },
        {
          heading: "How it is checked",
          bullets: [
            "200+ automated tests run on fake Discord objects and an in-memory database; every new handler gets a test that an outsider is refused.",
            "GitHub Actions runs them on Node 22 and 24 on every push.",
            "Live runs on the server: the first real order went from the form to a confirmed payment in November 2026.",
          ],
        },
        {
          heading: "What is next",
          bullets: [
            "Orders paid 50/50: today the bot knows one payment status; the second half should be its own step.",
            "Stripe payment links right from a ticket.",
            "Reply templates for managers and an early-access role for Discord members.",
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
        "An add-on for the Axiom editor in Minecraft with 12 terrain tools. I built them for my own landscape work.",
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
            "I designed, tested and shipped every tool alone: the shapes, the settings and their limits, the presets, and how they behave in Axiom. I test them in real builds.",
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
            { title: "Road Decay and Edge Grass", text: "Breaks up a road with patches of dirt and broken cobblestone; turns the rim of each terrain step into moss and the rest into grass." },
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
            "One jar works on Minecraft 26.2-26.4 and Axiom 6.1.3-6.2.1. The build checks every one of these versions and fails if the code calls something that does not exist there.",
            "I try the tools in my own builds.",
          ],
        },
        {
          heading: "What is next",
          bullets: [
            "Better tools and new ones: paths, more kinds of rocks and other terrain.",
            "Publishing on Modrinth or a similar platform, with updates through it.",
          ],
          body: [
            "10 builders already use the tools. They save 80%+ of the time on 15 routine building tasks: a task that took 30 minutes now takes 2, and a full build 15-30 minutes instead of 3-4 hours. Once the tools are in good shape, I want to launch SouTools publicly.",
          ],
        },
      ],
    },

    cmi: {
      title: "CMI mobile app",
      tagline:
        "Continuous Market Insights: Proceedit's AI market analysis on a phone. I owned it on the product side, led the front-end delivery and worked out the new database with the backend developer.",
      facts: [
        { label: "My part", value: "Product side, design, front end" },
        { label: "Stack", value: "Flutter, FlutterFlow" },
        { label: "Shipped", value: "App Store and Google Play, March 2026" },
        { label: "Result", value: "~200 registered users" },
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
            "A team of 7 developers and designers worked on CMI. I was in the core of it from June 2025:",
          ],
          bullets: [
            "Designed the screens together with one other designer",
            "Built the front end with two other developers",
            "Planned the product with a colleague",
            "Worked out with the backend developer how the backend and the database should work",
            "Led the team of 7 as Head of Application Unit from March 2026",
          ],
        },
        {
          heading: "The product side",
          body: [
            "Besides the screens, I decided with management what the team worked on next and made sure each release reached the stores in good shape.",
          ],
          bullets: [
            "Turned requests from stakeholders and management into one prioritized backlog for a team of 7 developers and designers",
            "Reviewed every design in Figma before development: iterations per design went from 4-5 to 1-2",
            "Approved 50+ builds through TestFlight and Google Play testing and handled about half of 100+ bug reports from 30 internal and external testers",
            "Introduced weekly progress reports: the manager's reporting time on related projects went down by about 30%",
            "Designed and built about 50 of the 100+ screens myself, in light and dark themes",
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
            "The first working version in 6 months (June – December 2025), on the App Store and Google Play since March 2026, about 200 registered users.",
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
        { label: "My part", value: "Ideas, design, front end, back end with RLS" },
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
            "Back end: page protection and the Google sign-in flow, the company profile actions",
            "The company directory: its database table with its access rule (RLS) and the scraper that reads company data from their websites",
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
      { label: "PageSpeed", value: "100 desktop, 99 mobile" },
      { label: "Status", value: "Live, with Stripe payments" },
    ],
    sections: [
      {
        heading: "The product",
        body: [
          "SouCampus is a Minecraft build business in one product. The studio side takes custom orders for maps, spawns and whole worlds, with a portfolio and client stories. The marketplace lists ready-made maps and builds. Customers pay through Stripe and download the map right away.",
          "In the first 6 months the site got 3,000+ visitors with organic traffic only, through SEO and AI-search optimization, without paid ads. In the same time I had 9 custom-order clients, and 5 maps were sold directly.",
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
          "Checkout with Stripe: live payments and instant download",
          "A security audit before the relaunch: row-level security policies, Stripe webhook signatures and file uploads",
          "Marketplace browsing: categories (spawns and hubs, adventure and RPG, minigames and PvP, buildings, interiors, landscape, assets), filters, collections and free maps",
          "Listing pages with ratings, buyers' reviews, purchase and view counts and a cart",
          "Similar maps picked by category, type and theme, not at random",
          "A wiki that answers the questions buyers used to ask in Discord, plus a changelog and support pages",
          "A file scanner: a separate Java 21 and Spring Boot service with ClamAV that checks every uploaded map before the listing goes live (archive safety, what is inside, antivirus). If it is down, the file is rejected, not let through. It went through a security audit and runs in Docker on my VPS, so outside creators can now upload their maps",
          "A new design of the whole site in December 2026, with a link to the SouCampus Discord server",
          "Free maps for members of the Discord server: people link their Discord account, and the site checks that they are on the server",
          "A creator dashboard: maps grouped by status, search and an analytics tab",
          "Map pages ready for search engines: price, rating and reviews are marked up for Google",
          "A review request after each purchase, on the order page and in the email",
          "Purchase statistics without cookies, unless the visitor accepts them",
        ],
      },
      {
        heading: "Performance",
        body: [
          "Speed is part of the product: SouCampus scores 100 on desktop, 99 on mobile and 100 for SEO on Google PageSpeed, last checked on 22 December 2026.",
          "The reports below are from an earlier run, on 16 November 2026, with the same scores. Accessibility 96, best practices 100 and SEO 100 on both. Scores move a few points between runs.",
        ],
      },
      {
        heading: "What's next",
        planned: true,
        body: [
          "Sales now depend on the catalog: there are too few maps to sell, and I have little time to build them myself. So the next step is to fill the catalog with my own maps and with maps from other creators. One creator has already confirmed they will publish on SouCampus.",
        ],
        bullets: [
          "Payouts to other sellers through Stripe. Customers already pay through Stripe; paying the authors is being set up.",
          "A better creator experience: clearer pages for adding a map and a better creator profile.",
          "Publishing in one click: a new map goes to the site, Discord, Planet Minecraft, BuiltByBit and other platforms, with the text adapted to each one.",
          "Discounts and promo codes for chosen maps.",
          "A new first screen of the marketplace, with an animated fox and a 3D market stall.",
          "A home page that also leads to the marketplace and answers common questions.",
          "Gamification, so people have more reasons to come back to the site.",
          "Discord bot upgrades: Stripe payment links from a ticket, 50/50 prepayment for large orders, reply templates for managers, an early-access role for Discord members and AI-drafted showcase posts from the site's admin.",
          "Later: SouCampus Ledger, a separate Java service that keeps the marketplace's money records, and a Patreon-style subscription inside the shop.",
        ],
      },
    ] satisfies CaseSection[] as CaseSection[],
    // Proof for the Performance section. Re-shoot when the site changes.
    lighthouse: [
      {
        src: "/projects/soucampus-lh-desktop.webp",
        alt: "PageSpeed Insights report for soucampus.online, desktop: performance 100, accessibility 96, best practices 100, SEO 100",
        caption: "Desktop · Performance 100 · Accessibility 96 · Best practices 100 · SEO 100",
      },
      {
        src: "/projects/soucampus-lh-mobile.webp",
        alt: "PageSpeed Insights report for soucampus.online, mobile: performance 99, accessibility 96, best practices 100, SEO 100",
        caption: "Mobile · Performance 99 · Accessibility 96 · Best practices 100 · SEO 100",
      },
    ],
    gallery: [
      { src: "/projects/soucampus-home.webp", alt: "SouCampus landing page", caption: "Landing" },
      { src: "/projects/soucampus-portfolio.webp", alt: "Portfolio of Minecraft builds", caption: "Portfolio" },
      { src: "/projects/soucampus-marketplace.webp", alt: "Marketplace with category filters and listings", caption: "Marketplace" },
      { src: "/projects/soucampus-listing.webp", alt: "Hollow Wharf listing with price, cart and checkout", caption: "Listing & checkout" },
      { src: "/projects/soucampus-profile.webp", alt: "Public creator profile with maps and reviews", caption: "Creator profile" },
      { src: "/projects/soucampus-wiki.webp", alt: "Wiki with guides for installing and using the maps", caption: "Wiki" },
      { src: "/projects/soucampus-update.webp", alt: "A changelog post: the marketplace is open", caption: "Changelog" },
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
    { name: "English", level: "B2" },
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
