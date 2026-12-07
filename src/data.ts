/* =====================================================================
   YOUR CONTENT LIVES HERE. This is the only source file you need to edit.
   Filled for: Deepanshu Shah — Flutter Developer
   ===================================================================== */

export const profile = {
  name: "Deepanshu Shah",
  first: "Deepanshu",
  role: "Flutter Developer",
  stack: ["Flutter", "Dart", "Firebase", "Riverpod", "REST APIs"],
  location: "Ghaziabad, India",
  /** IANA time zone */
  timezone: "Asia/Kolkata",
  /** Short label shown after the clock */
  timezoneLabel: "IST",
  intro:
    "I build fast, pixel-perfect Flutter apps — clean architecture, proper state management, and Firebase backends done right.",
  links: {
    github: "https://github.com/deepanshushah2002",
    linkedin: "https://www.linkedin.com/in/deepanshu-shah-/",
    email: "deepanshushah01@outlook.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "https://deepanshushah.vercel.app",
  title: "Deepanshu Shah · Flutter Developer",
  description:
    "Flutter developer building cross-platform mobile apps with clean architecture, Firebase backends, and real-world state management.",
};

/** Signature shown in the header, loading screen and book covers. */
export const signature = {
  text: "Deepanshu Shah",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to work",
  headline: "I build Flutter apps that feel native and perform fast.",
  work: {
    heading: "Three projects I built and shipped.",
    intro:
      "Real projects. Real problems solved. No tutorials — just shipping.",
  },
  projects: {
    heading: "What I build after lectures.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I reach for.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé, take my card or stamp your way to LinkedIn.",
  deskNote: "Open to Flutter Developer · Mobile · Internship roles",
  deskNoteSmall: "Delhi · Noida · Gurugram · Remote",
  photoCaption: "Ghaziabad, 2024",
  year: "2024",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "B.Tech Computer Science student at R.D. Engineering College, Ghaziabad, with a sharp focus on mobile development. I build production-ready Flutter apps with clean architecture, proper state management, and solid Firebase backends.",
    "Currently in my final year and shipping real projects every day — one commit at a time. Looking for Flutter Developer internships and entry-level roles in Delhi NCR.",
  ],
  values: [
    "Build it right the first time: clean architecture, proper separation of concerns.",
    "State management matters: Riverpod and Provider, chosen for the job at hand.",
    "Ship real apps, not tutorial clones — solve a problem someone actually has.",
    "Keep learning: every project teaches something new about Flutter and Dart.",
  ],
  /** Set to "" to hide */
  award: "",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "apps", value: "5 shipped" },
    { key: "stack", value: "Flutter + Firebase" },
    { key: "arch", value: "Clean + Riverpod" },
  ],
};

/** The 4 big numbers under the hero. */
export const metrics = [
  { value: "5+", label: "Flutter apps shipped" },
  { value: "16+", label: "technologies in stack" },
  { value: "2+", label: "years building with Flutter" },
  { value: "8.2", label: "CGPA in B.Tech CSE" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "newswire",
    tag: "Flutter · News",
    title: "An offline-first news app that works without internet.",
    summary:
      "Real-time news aggregation with full offline reading, bookmarks and category filters.",
    problem:
      "Most news apps break the moment your connection drops. I wanted an app that reads just as well on a train with no signal as it does on Wi-Fi.",
    approach: [
      "Fetched and stored articles locally using Hive for fast offline reads",
      "Built category filtering and bookmarks with Riverpod state management",
      "Added a clean reading view that strips clutter from every article",
    ],
    result: [
      { value: "Full", label: "offline reading" },
      { value: "Hive", label: "local cache" },
    ],
    stack: ["Flutter", "Dart", "NewsAPI", "Riverpod", "Hive"],
    diagram: [
      { label: "NewsAPI", kind: "in" },
      { label: "Cache check", kind: "aws" },
      { label: "Hive store", kind: "db" },
      { label: "Riverpod state", kind: "aws" },
      { label: "Article view", kind: "out" },
    ],
  },
  {
    id: "resumelab",
    tag: "Flutter · PDF Generation",
    title: "An ATS resume builder that outputs a real PDF.",
    summary:
      "Six resume templates, pixel-perfect layout with CustomPainter, and one-tap PDF export.",
    problem:
      "Most resume apps produce generic, ATS-unfriendly output. I wanted one where the layout is fully controlled in Flutter — not a web view — and exports a clean, recruiters-ready PDF.",
    approach: [
      "Drew all resume layouts with CustomPainter for pixel-perfect control over every element",
      "Built 6 distinct templates so users can switch styles without re-entering data",
      "Integrated pdf package for one-tap export — the PDF matches what you see on screen exactly",
    ],
    result: [
      { value: "6", label: "resume templates" },
      { value: "CustomPainter", label: "pixel-perfect layout" },
    ],
    stack: ["Flutter", "Dart", "CustomPainter", "PDF package"],
    diagram: [
      { label: "User input", kind: "in" },
      { label: "Template engine", kind: "aws" },
      { label: "CustomPainter", kind: "ai" },
      { label: "PDF renderer", kind: "aws" },
      { label: "PDF export", kind: "out" },
    ],
  },
  {
    id: "ndmc311",
    tag: "Web · Live at NDMC ICCC",
    title: "A live analytics dashboard used inside NDMC's command centre.",
    summary:
      "Turns raw 311 complaint Excel exports into real-time pendency dashboards and officer-wise PDF/Excel reports.",
    problem:
      "NDMC staff were manually processing hundreds of 311 complaint rows in Excel. There was no quick way to see which officer had the most pending work or export a clean report.",
    approach: [
      "Built a web tool that reads exported Excel files and generates live pendency dashboards instantly",
      "Added officer-wise report generation — exports PDF and Excel with one click",
      "Gated access with Firebase Auth and an admin toggle so only authorised staff can log in",
    ],
    result: [
      { value: "Live", label: "at NDMC ICCC" },
      { value: "PDF + Excel", label: "auto-reports" },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Firebase Auth", "Firestore"],
    diagram: [
      { label: "Excel upload", kind: "in" },
      { label: "Firebase Auth", kind: "aws" },
      { label: "Firestore", kind: "db" },
      { label: "Report engine", kind: "aws" },
      { label: "PDF / Excel", kind: "out" },
    ],
  },
];

/** First entry = your current/main job. The rest = education and courses. */
export const experience = [
  {
    role: "Flutter Developer (Self-directed)",
    company: "Personal Projects",
    period: "2022 – Present",
    place: "Ghaziabad, India",
    points: [
      "Built 5 Flutter apps: news, quiz, movies, social media and health",
      "Applied clean architecture with separation of UI, domain and data layers",
      "Used Riverpod and Provider for state management across different app types",
      "Integrated Firebase Auth, Firestore, Firebase Storage and Realtime Database",
      "Practiced REST API integration with NewsAPI and TMDB API",
    ],
  },
  {
    role: "B.Tech — Computer Science & Engineering",
    company: "R.D. Engineering College, Ghaziabad",
    period: "2022 – 2026",
    place: "Ghaziabad, UP",
    points: ["CGPA: 8.2 / 10 · Mobile and Cloud Technologies focus"],
  },
  {
    role: "Class XII — Science (PCM + CS)",
    company: "Senior Secondary School",
    period: "2021 – 2022",
    place: "India",
    points: ["Score: 88% · CBSE Board"],
  },
];

/**
 * First project = large featured card.
 * image: "/images/myapp.png"  → static screenshot
 * video: "/videos/myapp.mp4"  → hover to play, leave to stop
 * Leave both empty for the built-in placeholder.
 */
export const projects = [
  {
    title: "ResumeLab",
    tag: "Featured · Flutter · PDF",
    description:
      "ATS resume builder with 6 pixel-perfect templates drawn in CustomPainter. Fill your details once, pick a style, export a clean PDF in one tap.",
    stack: ["Flutter", "Dart", "CustomPainter", "PDF package"],
    repo: "https://github.com/deepanshushah2002",
    live: "",
    image: "",
    video: "/videos/resumelab.mp4",
  },
  {
    title: "CineMax",
    tag: "Flutter · TMDB API",
    description:
      "Movie discovery powered by TMDB. Browse trending films, watch trailers, build a watchlist. Pagination and fuzzy search built in.",
    stack: ["Flutter", "Dart", "TMDB API", "Provider", "REST"],
    repo: "https://github.com/deepanshushah2002",
    live: "",
    image: "",
    video: "", // e.g. "/videos/cinemax.mp4"
  },
  {
    title: "NewsWire",
    tag: "Flutter · Offline-first",
    description:
      "News app that reads just as well on a train with no signal as it does on Wi-Fi. Full offline reading with Hive caching, bookmarks and category filters.",
    stack: ["Flutter", "Dart", "NewsAPI", "Riverpod", "Hive"],
    repo: "https://github.com/deepanshushah2002",
    live: "",
    image: "",
    video: "",
  },
  {
    title: "Quiz Master",
    tag: "Flutter · Real-time Firebase",
    description:
      "Gamified quiz platform with live leaderboards, streaks and achievements. Users can create their own quiz sets and challenge friends in real time.",
    stack: ["Flutter", "Dart", "Firebase", "Firestore", "Provider"],
    repo: "https://github.com/deepanshushah2002",
    live: "",
    image: "",
    video: "",
  },
];

/** One look per book. Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<
  string,
  { title: string; sub: string; color: string }
> = {
  resume: { title: "Deepanshu Shah", sub: "Flutter Developer", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#1a3a2a" },
  work: { title: "Selected work", sub: "Apps I built", color: "#3a2a0a" },
  projects: { title: "Projects", sub: "Built after lectures", color: "#3a0a1a" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f3a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#2a1a4a" },
  contact: { title: "Contact", sub: "Let's build something", color: "#3a1a0a" },
};

/** The roadmap. 8 entries looks best. */
export const journey = [
  {
    year: "2019",
    title: "Aced Class X",
    place: "Secondary School",
    text: "Scored 91% in CBSE boards. First proof that consistent effort compounds.",
    tag: "Education",
  },
  {
    year: "2021",
    title: "Class XII Science",
    place: "Senior Secondary School",
    text: "88% in PCM + Computer Science. Wrote my first real programs here.",
    tag: "Education",
  },
  {
    year: "2022",
    title: "Started B.Tech CSE",
    place: "R.D. Engineering College",
    text: "Chose Computer Science with one goal: build things that actually work.",
    tag: "College",
  },
  {
    year: "2022",
    title: "Discovered Flutter",
    place: "Personal",
    text: "Stumbled onto Flutter and never looked back. One codebase, two platforms.",
    tag: "Turning point",
  },
  {
    year: "2023",
    title: "First apps shipped",
    place: "Personal projects",
    text: "Shipped CineMax and Social App — real auth, real APIs, real state management.",
    tag: "First ship",
  },
  {
    year: "2024",
    title: "NewsWire & Quiz Master",
    place: "Personal projects",
    text: "Built offline-first apps with Hive and real-time Firebase leaderboards.",
    tag: "Building",
  },
  {
    year: "2026",
    title: "Final year",
    place: "R.D. Engineering College",
    text: "Graduating with 8.2 CGPA and 5 shipped Flutter apps in my portfolio.",
    tag: "Now",
  },
  {
    year: "Next",
    title: "Your team?",
    place: "Delhi · Noida · Gurugram",
    text: "Looking for Flutter Developer roles. Let's build something together.",
    tag: "Open to work",
  },
];

export const moreRepos = [
  { name: "NewsWire", note: "Offline-first news app with Hive caching" },
  { name: "Quiz Master", note: "Real-time quiz platform with Firebase leaderboards" },
  { name: "Health Tracker", note: "Fully offline health tracker with SQLite" },
  { name: "Social App", note: "Full social platform with Firebase Auth and Firestore" },
];

export const skills = [
  {
    group: "Mobile",
    items: ["Flutter", "Dart", "Android Studio", "Kotlin (basics)"],
  },
  {
    group: "Backend & Database",
    items: [
      "Firebase Auth",
      "Firestore",
      "Firebase Storage",
      "SQLite",
      "MySQL",
      "REST APIs",
    ],
  },
  {
    group: "State Management",
    items: ["Riverpod", "Provider", "BLoC pattern", "Clean Architecture"],
  },
  {
    group: "Languages",
    items: ["Dart", "Java", "Python", "JavaScript", "HTML / CSS"],
  },
  {
    group: "Tools",
    items: ["Git & GitHub", "VS Code", "Figma", "Postman", "Android Studio"],
  },
];
