export type RepoKind = "Original" | "Team project" | "Contribution fork";
export type GitHubRepo = {
  id: string; title: string; repo: string; kind: RepoKind; category: string;
  summary: string; tags: string[]; evidence: string; note?: string;
  privateSource?: boolean; liveUrl?: string;
};
export const githubRepos: GitHubRepo[] = [
  {
    id: "setline-code", title: "Setline · bilingual collector marketplace", repo: "VideoPants/setline",
    kind: "Original", category: "Full-stack commerce", privateSource: true,
    summary: "A Pokémon TCG marketplace demo with master-set tracking, want lists, seller comparisons, vendor dashboards, and Stripe test-mode checkout in AED. English and Arabic interfaces support native RTL layouts.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Prisma", "PostgreSQL", "Auth.js", "next-intl", "Stripe test mode", "Zod", "Vitest"],
    evidence: "https://setline-chi.vercel.app", liveUrl: "https://setline-chi.vercel.app"
  },
  {
    id: "portfolio-code", title: "Personal portfolio · interactive engineering showcase", repo: "VideoPants/syed-ali-mustafa-wasti-portfolio",
    kind: "Original", category: "Interactive web development", privateSource: true,
    summary: "A responsive React portfolio with theme-aware profile and stack terminals, searchable projects and coursework, pausable motion, an animated WebGL background, and a server-side contact endpoint.",
    tags: ["React", "TypeScript", "Vite", "Motion", "Anime.js", "React Bits", "OGL", "Resend", "Turnstile", "Vercel"],
    evidence: "https://syed-ali-mustafa-wasti-portfolio.vercel.app", liveUrl: "https://syed-ali-mustafa-wasti-portfolio.vercel.app"
  },
  {
    id: "drover", title: "Discord Drover · Linux port", repo: "VideoPants/discord-drover-linux",
    kind: "Original", category: "Linux systems",
    summary: "A Linux adaptation of hdrover’s Discord Drover using a C shared library, socket interception, a configurable launcher, and desktop installation scripts.",
    tags: ["C", "Shell", "Linux", "LD_PRELOAD", "Sockets"],
    evidence: "https://github.com/VideoPants/discord-drover-linux/blob/master/drover.c",
    note: "Linux port of existing upstream work, with original-method credit to hdrover. Not an independently invented protocol."
  },
  {
    id: "search", title: "OmarchySearch · v2 redesign", repo: "VideoPants/OmarchySearch",
    kind: "Contribution fork", category: "Desktop UX",
    summary: "A categorized, split-pane launcher redesign with editable queries, keyboard navigation, file previews, default-app opening, and Omarchy 4 compatibility fallbacks.",
    tags: ["QML", "JavaScript", "Shell", "Quickshell", "Linux"],
    evidence: "https://github.com/VideoPants/OmarchySearch/blob/v2-redesign/Search.qml",
    note: "Contribution to anelcelik/OmarchySearch. The implementation is on the v2-redesign branch; the upstream PR is still open."
  },
  {
    id: "celestune", title: "Celestune · media-control compatibility", repo: "VideoPants/celestune-bar",
    kind: "Contribution fork", category: "Desktop integrations",
    summary: "A self-contained MPRIS controller that restores media handling on Omarchy 4, selects players using PipeWire stream affinity, and improves tooltip and distro-icon behavior.",
    tags: ["QML", "JavaScript", "MPRIS", "PipeWire", "Quickshell"],
    evidence: "https://github.com/VideoPants/celestune-bar/blob/fix/media-proxy-tooltip-icon/MediaSource.qml",
    note: "Contribution to FlipZ3ro/celestune-bar. The upstream PR was closed without merging; the implementation remains in the fork."
  },
  {
    id: "myrit-code", title: "myRIT · full-stack student hub", repo: "Hasan-github04/myRIT-app1",
    kind: "Team project", category: "Full-stack development",
    summary: "A mobile-first academic portal with React Native Web UI, an Express API, a seeded SQLite database, and query-backed student, academic, and event screens.",
    tags: ["React 19", "React Native Web", "Express", "SQLite", "TanStack Query"],
    evidence: "https://github.com/Hasan-github04/myRIT-app1/commit/c26e341037ae7bfdd47a1b404eecf4038bace15d",
    note: "My commits include the backend/database implementation, SQL refactoring, UI fixes, and theming. Login is simulated, not production authentication."
  },
  {
    id: "gpu-code", title: "GPU, crypto & policy analysis", repo: "VideoPants/GPU-Crypto-Policy-Analysis",
    kind: "Original", category: "Data engineering & ML",
    summary: "A Python KDD pipeline joining market and policy data, engineering features, and applying correlation analysis, Ridge regression, Random Forest classification, and K-Means clustering.",
    tags: ["Python", "pandas", "scikit-learn", "Feature engineering", "KDD"],
    evidence: "https://github.com/VideoPants/GPU-Crypto-Policy-Analysis/tree/main/code",
    note: "The regression target in the public code is a GPU stock index. CV-reported outcomes are not independently benchmarked here."
  },
  {
    id: "eco-code", title: "EcoTrack · carbon insights", repo: "Vyshnav-Ramesh/ecotrack",
    kind: "Team project", category: "API integration & visualization",
    summary: "A React carbon-tracking dashboard with Climatiq integration, weather and energy hooks, interactive charts, input validation, and preference-based trend filtering.",
    tags: ["React", "JavaScript", "Climatiq", "Chart.js", "CSS Modules"],
    evidence: "https://github.com/Vyshnav-Ramesh/ecotrack/pull/11",
    note: "My contributions include six merged authored PRs, direct bug-fix commits, and integration of a teammate’s PR."
  },
  {
    id: "omarchy-code", title: "Omarchy · web apps & clock-time reminders", repo: "VideoPants/omarchy",
    kind: "Contribution fork", category: "Linux automation",
    summary: "Contributions proposing browser-aware web-app launching and clock-time reminders, including typed scheduling previews, next-day rollover, systemd calendar timers, and parsing regression tests.",
    tags: ["Bash", "QML", "JavaScript", "systemd", "xdg-open", "Desktop entries", "Shell tests"],
    evidence: "https://github.com/omacom/omarchy/pull/11044",
    note: "Contribution to omacom/omarchy. This is an open proposal, not a shipped upstream feature."
  },
  {
    id: "airport-code", title: "Airport operations simulator", repo: "VideoPants/airport-management-system",
    kind: "Original", category: "Desktop & concurrent systems",
    summary: "A Java/JavaFX flight-management application with a socket server that handles client connections in separate threads and tracks departure and landing reschedules.",
    tags: ["Java", "JavaFX", "Sockets", "Threads", "OOP"],
    evidence: "https://github.com/VideoPants/airport-management-system/blob/main/Server.java"
  },
  {
    id: "banking", title: "Banking CSV visualization toolkit", repo: "VideoPants/Banking-Data-Visualizer",
    kind: "Original", category: "Data visualization",
    summary: "A CSV analysis utility that detects numeric and categorical columns, removes missing rows, converts numeric types, and generates bar and pie charts.",
    tags: ["Python", "pandas", "Matplotlib", "Seaborn", "CSV"],
    evidence: "https://github.com/VideoPants/Banking-Data-Visualizer/blob/main/BankingDataVisualizer.py"
  },
  {
    id: "spaceframe", title: "SpaceFrame · an astronomy website", repo: "VideoPants/The-Light-and-Darkness-of-the-Universe",
    kind: "Original", category: "Collaborative web coursework",
    summary: "A multi-page astronomy site covering stars, supernovae, gamma rays, wormholes, and dark matter, with responsive navigation, media, and reference pages.",
    tags: ["HTML", "CSS", "Responsive design", "Navigation", "Astronomy"],
    evidence: "https://github.com/VideoPants/The-Light-and-Darkness-of-the-Universe/blob/main/index.html",
    note: "Collaborative academic work hosted in my repository. My commit history includes mobile navigation, styles, media, and reference-link improvements."
  },
  {
    id: "game", title: "2D game-loop foundations", repo: "VideoPants/2DGameTutorial",
    kind: "Original", category: "Tutorial-based learning",
    summary: "A Java Swing learning prototype with a delta-timed game loop, a 60 FPS target, keyboard movement, double buffering, and separate entity and player classes.",
    tags: ["Java", "Swing", "Java2D", "Game loop", "Keyboard input"],
    evidence: "https://github.com/VideoPants/2DGameTutorial/blob/master/src/main/java/main/GamePanel.java",
    note: "A tutorial-based prototype, not a finished game. The FPS value is a timing target, not a measured performance result."
  },
  {
    id: "csv-cli", title: "CSV cleaning & sorting CLI", repo: "VideoPants/Group3-activity3",
    kind: "Original", category: "Collaborative programming coursework",
    summary: "An introductory staged CSV workflow exploring missing-value replacement, insertion sort, column selection, and text-based visualization.",
    tags: ["Python", "CSV", "Insertion sort", "Data cleaning", "CLI"],
    evidence: "https://github.com/VideoPants/Group3-activity3/blob/main/Group3-activity3.py",
    note: "Early coursework with rough edges retained in the original code; presented as a learning exercise, not a production data tool."
  },
  {
    id: "cart", title: "Inventory & shopping-cart exercise", repo: "VideoPants/Group4-activity4",
    kind: "Original", category: "Collaborative programming coursework",
    summary: "An introductory inventory and cart model exploring CSV loading, product quantities, add/remove operations, discount rules, and checkout totals.",
    tags: ["Python", "CSV", "OOP", "Inventory", "CLI"],
    evidence: "https://github.com/VideoPants/Group4-activity4/blob/main/Group3-activity4.py",
    note: "An academic prototype. The public file contains constructor and entry-point naming errors, so it is not presented as a working production application."
  },
  {
    id: "currency", title: "AED currency-conversion CLI", repo: "VideoPants/Group3-activity2",
    kind: "Original", category: "Collaborative programming coursework",
    summary: "A menu-driven Python exercise converting AED to and from EUR, GBP, and USD using fixed constants and reusable conversion functions.",
    tags: ["Python", "Functions", "Control flow", "CLI", "Input handling"],
    evidence: "https://github.com/VideoPants/Group3-activity2/blob/main/Group3-activity2.py",
    note: "Uses hard-coded historical rates, not live exchange-rate data."
  },
  {
    id: "turtle", title: "Color-driven geometric patterns", repo: "VideoPants/Group3-activity1",
    kind: "Original", category: "Collaborative programming coursework",
    summary: "A Turtle graphics exercise drawing repeated hexagons, circles, and squares with user-selected fill and border colors.",
    tags: ["Python", "Turtle", "Geometry", "Functions", "User input"],
    evidence: "https://github.com/VideoPants/Group3-activity1/blob/main/Group3-activity1.py"
  },
  {
    id: "calculator", title: "Command-line scientific calculator", repo: "VideoPants/Calculator",
    kind: "Original", category: "Programming foundations",
    summary: "An early Python calculator implementing arithmetic, powers, square roots, and trigonometric functions through a command-line operation menu.",
    tags: ["Python", "cmath", "Arithmetic", "Trigonometry", "CLI"],
    evidence: "https://github.com/VideoPants/Calculator/blob/main/Calculator.py",
    note: "Introductory code, without comprehensive input or division-by-zero handling."
  }
];

export type Contribution = {
  id: string; repo: string; title: string; original?: string; kind: "Authored PR" | "Direct commits" | "Merged teammate PR";
  state: "Open" | "Merged" | "Closed, unmerged" | "Committed";
  date: string; summary: string; url: string; tags: string[];
};
export const contributions: Contribution[] = [
  { id:"omarchy-reminders-pr",repo:"omacom/omarchy",title:"Schedule reminders for a time of day",original:"Let reminders be set for a time of day",kind:"Authored PR",state:"Open",date:"Oct 2026",
    summary:"Extended the reminder prompt with clock times, short durations, and a scheduling preview. Added next-day rollover, UTC systemd calendar timers for wall-clock scheduling across suspend and daylight-saving changes, and parsing regression tests while preserving numeric minute countdowns.",
    url:"https://github.com/omacom/omarchy/pull/15136",tags:["Bash","QML","JavaScript","systemd","Time parsing","Regression tests"] },
  { id:"celestune-pr",repo:"FlipZ3ro/celestune-bar",title:"Restore Omarchy 4 media controls",kind:"Authored PR",state:"Closed, unmerged",date:"Sep 2026",
    summary:"Replaced the unavailable shell media proxy with direct MPRIS control, PipeWire-aware player selection, an English tooltip, and configurable distro branding.",
    url:"https://github.com/FlipZ3ro/celestune-bar/pull/2",tags:["QML","MPRIS","PipeWire"] },
  { id:"omarchy-pr",repo:"omacom/omarchy",title:"Launch web apps in the default browser",kind:"Authored PR",state:"Open",date:"Sep 2026",
    summary:"Added a browser-choice install flow, a web-app identity marker, migration of existing launchers, consistent removal detection, and regression tests.",
    url:"https://github.com/omacom/omarchy/pull/11044",tags:["Bash","Desktop integration","Tests"] },
  { id:"search-pr",repo:"anelcelik/OmarchySearch",title:"Redesign launcher UX and restore app discovery",kind:"Authored PR",state:"Open",date:"Aug–Sep 2026",
    summary:"Introduced editable queries, categorized tabs, a preview pane, default MIME-app opening, DesktopEntries fallbacks, and location-derived plugin paths.",
    url:"https://github.com/anelcelik/OmarchySearch/pull/1",tags:["QML","JavaScript","UX"] },
  { id:"myrit-commits",repo:"Hasan-github04/myRIT-app1",title:"Build the API and SQLite data layer",kind:"Direct commits",state:"Committed",date:"Nov 2025–Apr 2026",
    summary:"Added Express routes, schema and seed files, database initialization, and frontend API access; related commits refactor SQL and improve routing, UI, and theming.",
    url:"https://github.com/Hasan-github04/myRIT-app1/commit/c26e341037ae7bfdd47a1b404eecf4038bace15d",tags:["Express","SQLite","React"] },
  { id:"eco-direct",repo:"Vyshnav-Ramesh/ecotrack",title:"Fix date handling and dashboard data behavior",original:"Bug Fixes #4",kind:"Direct commits",state:"Committed",date:"Nov 2025",
    summary:"Updated chart and activity handling, location inputs, weather/energy hooks, shared constants, and date utilities in a direct bug-fix commit.",
    url:"https://github.com/Vyshnav-Ramesh/ecotrack/commit/aab63cbdb7fe2e34e6b44c0ba8c5971107833db5",tags:["JavaScript","Dates","Data hooks"] },
  { id:"eco-11",repo:"Vyshnav-Ramesh/ecotrack",title:"Connect preferences to emission-trend filters",original:"Bug Fixes #2",kind:"Authored PR",state:"Merged",date:"Nov 2025",
    summary:"Implemented preference-based chart filtering, fixed component import paths, and reorganized components and their styles into dedicated folders.",
    url:"https://github.com/Vyshnav-Ramesh/ecotrack/pull/11",tags:["React","Chart.js","CSS Modules"] },
  { id:"eco-10",repo:"Vyshnav-Ramesh/ecotrack",title:"Bound carbon-activity input values",original:"Bug Fix #1",kind:"Authored PR",state:"Merged",date:"Nov 2025",
    summary:"Added an upper bound of 1,000,000 to activity amounts with visible validation feedback before the carbon-estimation request.",
    url:"https://github.com/Vyshnav-Ramesh/ecotrack/pull/10",tags:["Validation","Forms","React"] },
  { id:"eco-7",repo:"Vyshnav-Ramesh/ecotrack",title:"Repair charts, layout, and footer positioning",kind:"Authored PR",state:"Merged",date:"Nov 2025",
    summary:"Updated chart rendering, dashboard layout, footer and insights styles, and shared data helpers.",
    url:"https://github.com/Vyshnav-Ramesh/ecotrack/pull/7",tags:["Chart.js","CSS","UI fixes"] },
  { id:"eco-5",repo:"Vyshnav-Ramesh/ecotrack",title:"Migrate carbon estimates to Climatiq",kind:"Authored PR",state:"Merged",date:"Nov 2025",
    summary:"Switched the carbon service from Carbon Interface to Climatiq and updated the corresponding data hook and request handling.",
    url:"https://github.com/Vyshnav-Ramesh/ecotrack/pull/5",tags:["Climatiq","API integration","Hooks"] },
  { id:"eco-4",repo:"Vyshnav-Ramesh/ecotrack",title:"Integrate a teammate’s dashboard and styling",kind:"Merged teammate PR",state:"Merged",date:"Nov 2025",
    summary:"Merged Vyshnav-Ramesh’s page, layout, and theme work into the team project; authorship of that implementation belongs to the teammate.",
    url:"https://github.com/Vyshnav-Ramesh/ecotrack/pull/4",tags:["Team integration","Git workflow"] },
  { id:"eco-3",repo:"Vyshnav-Ramesh/ecotrack",title:"Introduce carbon, weather, and energy data hooks",original:"API Integration #2",kind:"Authored PR",state:"Merged",date:"Nov 2025",
    summary:"Created API-service and React-hook layers for the three data sources, separating fetching concerns from interface components.",
    url:"https://github.com/Vyshnav-Ramesh/ecotrack/pull/3",tags:["APIs","React hooks","Services"] },
  { id:"eco-1",repo:"Vyshnav-Ramesh/ecotrack",title:"Set up environment-file exclusions and service structure",original:"API Key Integration",kind:"Authored PR",state:"Merged",date:"Nov 2025",
    summary:"Added environment-file exclusions to gitignore and established carbon, energy, and weather service files.",
    url:"https://github.com/Vyshnav-Ramesh/ecotrack/pull/1",tags:["Configuration","Git hygiene","Services"] }
];
