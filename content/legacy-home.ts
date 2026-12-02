/**
 * The home page at "/" as it was before the other home pages were added.
 * Links to it are already out in sent CVs, so it stays as it was.
 * Case studies and project pages read content/site.ts.
 */
import type { Hobby, Job, Language, Link, Metric, Project, Recommendation, TechGroup } from "./site";

export const legacySite = {
  name: "Yevhenii Stavytskyi",
  title: "Junior Full-Stack Developer",
  // The one positioning line: hero, <title> and meta description all use it.
  tagline:
    "Junior full-stack developer in Tallinn. I build with TypeScript and PostgreSQL, I'm learning Java and Spring Boot, and I want to work on software that moves money.",
  location: "Tallinn, Estonia",
  avatar: "/portrait.webp",
  // The general CV (public/). Replace the file to update it; keep the name.
  cvHref: "/CV_Yevhenii_Stavytskyi.pdf",

  // Words in the bio that become links (first occurrence only).
  aboutLinks: {
    SouCampus: "https://soucampus.online/marketplace",
    Crossdesk: "https://crossdeskmatch.vercel.app/",
  } as Record<string, string>,

  about: [
    "I got my first paid Minecraft build in 2018, and years of briefs, deadlines and revisions taught me to deliver what the client actually asked for.",
    "Since 2025 I do the same with software: I led the front end of a mobile app that shipped to both stores at proceedit, and I build a marketplace with payments and database-level access control on my own.",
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
      context: "HR admin time per candidate, bachelor's thesis built for proceedit",
      href: "/projects/onboarding-automation",
    },
    {
      label: "Speed",
      value: "100 / 99",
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
        ["Speed", "PageSpeed 100 desktop / 99 mobile"],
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
        alt: "Screen recording in dark mode: the SouCampus home page and its recent projects, then the portfolio carousel",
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
      // Promo screens made by proceedit's designer.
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
      line: "My bachelor's thesis, built for proceedit: n8n takes a candidate from the application email to the first working day.",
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
      title: "proceedit website",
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
        alt: "Screen recording: the proceedit website landing page",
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
        ["Interest", "4 builders have asked about it"],
      ],
      tags: ["Java", "Fabric", "GitHub Actions", "Python", "PowerShell"],
      caseStudy: "/projects/soutools",
      media: {
        kind: "list",
        label: "Axiom add-on",
        items: ["Floating Rock", "Carved Rock", "Palette Brush", "Ocean Floor", "Bushes"],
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

  // Newest first. proceedit: only dated facts sit under a role; the rest goes
  // under "Across the whole time".
  experience: [
    {
      role: "Founder & sole engineer",
      org: "SouCampus",
      period: "Jun 2026 – Present",
      summary: "A marketplace and studio site for Minecraft builds, built alone from architecture to production.",
      highlights: [
        "Built the marketplace: categories, filters, ratings, collections, similar-map suggestions and a cart.",
        "Built the studio side: portfolio, client stories, custom orders, a wiki, changelog and support pages.",
        "Authentication and the database on Supabase (PostgreSQL), with row-level security deciding who reads each row.",
        "Stripe checkout is built; payments are not switched on yet.",
        "Ran a security audit before the relaunch: row-level security policies, Stripe webhook signatures and file uploads.",
        "PageSpeed 100 on desktop and 99 on mobile in production.",
        "The site has already brought 3 custom-order clients; 5 maps sold directly.",
      ],
      tech: ["TypeScript", "Next.js", "React", "Node.js", "Tailwind CSS", "Motion", "Supabase (PostgreSQL)", "Stripe", "Google Analytics", "REST APIs", "GitHub", "Vercel"],
    },
    {
      role: "Full Stack Developer → Head of Application Unit",
      org: "proceedit",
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
      role: "Freelance Minecraft Level Designer",
      org: "Self-employed",
      period: "2018 – Present",
      summary: "Multiplayer maps and structures for clients worldwide; first paid build in 2018.",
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
      items: ["TypeScript", "Next.js", "React", "PostgreSQL", "Supabase", "Stripe", "Tailwind CSS", "Vercel", "Flutter", "FlutterFlow", "Shopify"],
    },
    {
      level: "Used in projects",
      note: "Built something real with it",
      items: ["Node.js", "n8n", "OpenAI API", "REST APIs", "GraphQL", "Liquid", "Figma", "Git"],
    },
    {
      level: "Learning now",
      note: "Java and Spring Boot since October 2026",
      items: ["Java", "Spring Boot", "Kubernetes"],
    },
  ],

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
    text: "Hiring a junior developer? Email is the fastest way to reach me.",
    email: "stavytskyiyevhenii@gmail.com",
    linkedin: "https://www.linkedin.com/in/eugenestavytskyi/",
    github: "https://github.com/SouCampusV2",
  },
} as const;
