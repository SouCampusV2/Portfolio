/**
 * Every number and date that appears in more than one place on the site.
 * The home pages, case studies and project cards read them from here, so a
 * number is changed once and never disagrees with itself.
 *
 * Ranges use a hyphen (4-5), not a dash.
 */
export const facts = {
  proceedit: {
    name: "Proceedit",
    what: "fintech startup, AI market analytics",
    place: "Barcelona, remote",
    period: "Jan 2025 – Jun 2026",
    years: "1.5 years",
    // Official path inside the company, oldest first.
    path: [
      { role: "Full Stack Developer", period: "Jan – Aug 2025" },
      { role: "Frontend Supervisor", period: "Aug 2025 – Mar 2026" },
      { role: "Head of Application Unit", period: "Mar – Jun 2026" },
    ],
    team: "7",
    // People he worked with directly, other units included (owner, 22.12.2026).
    colleagues: "15",
    screens: "100+",
    screensOwn: "~50",
    iterationsBefore: "4-5",
    iterationsAfter: "1-2",
    builds: "50+",
    bugReports: "100+",
    testers: "30",
    reportingCut: "~30%",
    rampBefore: "3 weeks",
    rampAfter: "2 weeks",
    interns: "~15",
    pageSpeedBefore: "70",
    pageSpeedAfter: "88",
    pageWeightCut: "40%",
  },
  cmi: {
    users: "~200",
    release: "March 2026",
    firstVersion: "6 months",
  },
  soucampus: {
    since: "Jun 2026",
    visitors: "3,000+",
    visitorsPeriod: "first 6 months",
    // All clients of the last 6 months, not only those from the site (owner, 22.12.2026).
    orderClients: "9",
    mapSales: "5",
    tests: "450+",
    // Desktop, mobile and SEO: PageSpeed Insights, 22.12.2026 15:26, screenshots on /soucampus.
    pageSpeed: "100",
  },
  botcampus: { tests: "200+", orders: "3" },
  scanner: { tests: "40+" },
  // Site, bot and scanner together (479 + 210 + 41, counted 12.12.2026).
  testsTotal: "700+",
  // Clients, not projects (owner, 22.12.2026).
  // studioClients: per month, clients of the studios whose tickets he oversaw, not his own 103 (owner, 23.12.2026).
  freelance: { since: "2018", clients: "103", years: "8+", replyTime: "~1 hour", studios: "6", studioClients: "50+" },
  hiring: { before: "24", after: "2", cut: "91.6%" },
  crossdesk: { days: "2", team: "three", place: "4th" },
  soutools: {
    tools: "12",
    tasks: "15",
    timeSaved: "80%+",
    builders: "10",
    taskBefore: "30 min",
    taskAfter: "2 min",
    buildBefore: "3-4 hours",
    buildAfter: "15-30 min",
  },
} as const;
