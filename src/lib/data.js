// Project images
import ttt1 from "@/assets/ticTacToe/ttt1.webp";
import ttt2 from "@/assets/ticTacToe/ttt2.webp";
import ttt3 from "@/assets/ticTacToe/ttt3.webp";
import ttt4 from "@/assets/ticTacToe/ttt4.webp";
import ttt5 from "@/assets/ticTacToe/ttt5.webp";
import ppsk1 from "@/assets/pingpong/ppsk1.webp";
import ppsk2 from "@/assets/pingpong/ppsk2.webp";
import ppsk3 from "@/assets/pingpong/ppsk3.webp";
import ppsk4 from "@/assets/pingpong/ppsk4.webp";
import ppsk5 from "@/assets/pingpong/ppsk5.webp";
import note1 from "@/assets/note/note1.webp";
import note2 from "@/assets/note/note2.webp";
import note3 from "@/assets/note/note3.webp";
import note4 from "@/assets/note/note4.webp";
import note5 from "@/assets/note/note5.webp";
import note6 from "@/assets/note/note6.webp";
import note7 from "@/assets/note/note7.webp";
import kapow1 from "@/assets/kapow/ka-pow-desktop-clean.png";
import kapow2 from "@/assets/kapow/ka-pow-desktop-check.png";
import kapow3 from "@/assets/kapow/ka-pow-bestof-menu.png";
import kapow4 from "@/assets/kapow/ka-pow-match-win.png";
import kapow5 from "@/assets/kapow/ka-pow-win.png";
import kapow6 from "@/assets/kapow/ka-pow-win-inline.png";
import kapow7 from "@/assets/kapow/ka-pow-lose.png";
import jaroche1 from "@/assets/jaroche/jaroche-landing.png";
import jaroche2 from "@/assets/jaroche/jaroche-shop.png";
import jaroche3 from "@/assets/jaroche/jaroche-about.png";
import jaroche4 from "@/assets/jaroche/jaroche-journal.png";

export const siteConfig = {
  name: "Carl Anthony Dayoc",
  title: "Developer",
  email: "anthonycarl56@gmail.com",
  description:
    "I am an entry-level IT graduate with hands-on experience in web and mobile development. I have worked with technologies such as React, Next.js, Flutter, Spring Boot, and SQL to build and support monitoring systems, data loggers, and management applications. Through my internship and junior programmer role, I've contributed to UI development, backend integration, system testing, and documentation. I am a fast learner with strong problem-solving skills and a passion for continuously improving my technical abilities through real-world projects and collaboration.",
  heroIntro:
    "Full-stack developer building web and mobile experiences across React, Next.js, Node, Spring Boot, and Flutter.",
  heroHeadline: "I BUILD APPLICATIONS THAT BRING YOUR IDEAS TO LIFE",
  // Hero name, one entry per line
  heroName: ["Carl Anthony", "Dayoc"],
  navCta: "Contact me",
  menuLabels: { open: "Open menu", close: "Close menu", home: "Back to top" },
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  socials: {
    github: "https://github.com/Toniownn",
    linkedin: "https://www.linkedin.com/in/carl-anthony-dayoc-361b35168",
    twitter: "https://x.com/Toniownn",
  },
};

export const projects = [
  {
    name: "Jaroché",
    description:
      "A full-stack ecommerce platform for an heirloom crochet atelier — editorial product browsing, cart, Stripe checkout, and an admin dashboard. Built with Next.js 15 (App Router), an Express + Prisma + PostgreSQL API, JWT auth, and Zod schemas shared across the monorepo.",
    images: [jaroche1, jaroche2, jaroche3, jaroche4],
    tags: [
      "Next.js",
      "React",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "Tailwind",
    ],
    github: "https://github.com/Toniownn",
    live: "https://jaroche.eltonyo.site",
  },
  {
    name: "Tic-Tac-Toe",
    description:
      "An interactive web-based application that recreates the classic two-player game on a 3x3 grid. The game manages player turns, validates each move, and continuously checks all possible winning combinations. It automatically determines when a player wins or when the match ends in a draw, providing clear visual feedback to the users.",
    images: [ttt1, ttt2, ttt3, ttt4, ttt5],
    tags: ["HTML", "CSS", "JavaScript", "React"],
    github: "https://github.com/Toniownn/React-Tic-Tac-Toe",
    live: "https://react-tic-tac-toe-nine-murex.vercel.app/",
  },
  {
    name: "Ka-Pow",
    description:
      "A polished Rock-Paper-Scissors web game with a custom design system, best-of-N match flow, and animated round results. Built with React, TypeScript, and Tailwind, featuring a clean desktop UI, win/lose feedback states, and a configurable match menu.",
    images: [kapow1, kapow2, kapow3, kapow4, kapow5, kapow6, kapow7],
    tags: ["React", "TypeScript", "Tailwind", "Vite"],
    github: "https://github.com/Toniownn",
  },
  {
    name: "Ping Pong Score Keeper",
    description:
      "An interactive scoreboard application designed for tracking ping-pong matches. Users can define a winning score, and the system automatically updates player scores in real time. Once a player reaches the selected winning number, the app clearly highlights the winner.",
    images: [ppsk1, ppsk2, ppsk3, ppsk4, ppsk5],
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Toniownn/PingPongScoreKeeper",
    live: "https://ping-pong-score-keeper-one.vercel.app/",
  },
  {
    name: "Note App",
    description:
      "A sticky notes application that allows users to create an account and log in to manage their notes securely. Users can create multiple folders to organize their notes by category, and easily add, edit, or delete notes within each folder. The app provides a simple and intuitive interface.",
    images: [note1, note2, note3, note4, note5, note6, note7],
    tags: ["React", "TypeScript", "Firebase", "Tailwind", "Shadcn"],
    github: "https://github.com/Toniownn/Note-App-Public",
  },
];

// Order here is the filter-row order
export const skillCategories = [
  "Frontend",
  "Backend",
  "Mobile",
  "Databases",
  "Languages",
  "Tools",
];

// Projects every core tool touched (used for Git / GitHub)
const everyProject = ["Jaroché", "Tic-Tac-Toe", "Ka-Pow", "Ping Pong", "Note App"];

export const skills = [
  // Frontend
  { name: "React", color: "#61DAFB", icon: "SiReact", category: "Frontend", usedIn: ["Jaroché", "Ka-Pow", "Note App", "Tic-Tac-Toe", "Telpro"] },
  { name: "Next.js", color: "#000000", icon: "SiNextdotjs", category: "Frontend", usedIn: ["Jaroché", "BigBlue Logistics"] },
  { name: "Tailwind", color: "#06B6D4", icon: "SiTailwindcss", category: "Frontend", usedIn: ["Jaroché", "Ka-Pow", "Note App"] },
  { name: "HTML5", color: "#E34F26", icon: "SiHtml5", category: "Frontend", usedIn: ["Ping Pong", "Tic-Tac-Toe", "CTU Library"] },
  { name: "CSS3", color: "#2965F1", icon: "SiCss", category: "Frontend", usedIn: ["Ping Pong", "Tic-Tac-Toe", "CTU Library"] },
  // Backend
  { name: "Node.js", color: "#339933", icon: "SiNodedotjs", category: "Backend", usedIn: ["Jaroché API", "Telpro"] },
  { name: "Express", color: "#555555", icon: "SiExpress", category: "Backend", usedIn: ["Jaroché API", "Telpro"] },
  { name: "Spring Boot", color: "#6DB33F", icon: "SiSpringboot", category: "Backend", usedIn: ["BigBlue Logistics"] },
  // Mobile
  { name: "Flutter", color: "#02569B", icon: "SiFlutter", category: "Mobile", usedIn: ["BigBlue Logistics"] },
  { name: "Dart", color: "#0175C2", icon: "SiDart", category: "Mobile", usedIn: ["BigBlue Logistics"] },
  // Databases
  { name: "MongoDB", color: "#47A248", icon: "SiMongodb", category: "Databases", usedIn: ["BigBlue Logistics"] },
  { name: "MySQL", color: "#4479A1", icon: "SiMysql", category: "Databases", usedIn: ["CTU Library"] },
  { name: "PostgreSQL", color: "#4169E1", icon: "SiPostgresql", category: "Databases", usedIn: ["Jaroché", "Telpro"] },
  // Languages
  { name: "JavaScript", color: "#F7DF1E", icon: "SiJavascript", category: "Languages", usedIn: ["Ping Pong", "Tic-Tac-Toe", "CTU Library", "LOT Realty"] },
  { name: "TypeScript", color: "#3178C6", icon: "SiTypescript", category: "Languages", usedIn: ["Ka-Pow", "Note App"] },
  // Tools
  { name: "Git", color: "#F05032", icon: "SiGit", category: "Tools", usedIn: everyProject },
  { name: "GitHub", color: "#181717", icon: "SiGithub", category: "Tools", usedIn: everyProject },
  // TODO(Carl): fill in where Figma was used
  { name: "Figma", color: "#F24E1E", icon: "SiFigma", category: "Tools", usedIn: [] },
];

export const alsoWorkedWith = [
  "PHP",
  "Laravel",
  "Java",
  "Electron",
  "Prisma",
  "Stripe",
  "Firebase",
  "REST APIs",
  "n8n",
  "WordPress",
  "Claude Code",
  "shadcn/ui",
];

export const experiences = [
  {
    year: "Feb. 2026 — May 2026",
    role: "Full Stack Developer / AI Automation Specialist",
    company: "Telpro (Project-based)",
    tags: [
      "React",
      "Express",
      "PostgreSQL",
      "SQL",
      "n8n",
      "WordPress",
      "Claude Code",
    ],
    bullets: [
      "Designed and built an <strong>automated dialer system</strong> to streamline outbound client calls, reducing manual effort and improving contact rates.",
      "Implemented a <strong>Telegram quiz bot using n8n</strong> to automatically deliver questionnaires to all members in a group chat, improving team engagement and knowledge sharing.",
      "Built a custom <strong>Language Switcher Plugin</strong> for the Cebu Grand Realty WordPress site using <strong>Claude Code</strong>, enabling users to browse property listings and dynamic content in their preferred language.",
    ],
  },
  {
    year: "Aug. 2024 — Aug. 2025",
    role: "Junior Programmer",
    company: "BigBlue Logistic Corp.",
    tags: [
      "PHP",
      "Laravel",
      "Next.js",
      "MongoDB",
      "Flutter",
      "Spring Boot",
      "REST API",
    ],
    bullets: [
      "Contributed to a <strong>Next.js + MongoDB</strong> web-based data logger for real-time temperature monitoring and record management.",
      "Migrated backend modules from <strong>PHP Laravel to Spring Boot</strong> by translating business logic, database operations, and REST APIs into Java-based services.",
      "Developed <strong>UI components</strong> and a <strong>Flutter mobile interface</strong> for record monitoring, integrating with the Spring Boot backend.",
      "Participated in <strong>debugging, testing, and performance improvements</strong> to enhance application stability and software quality.",
      "Collaborated with developers to implement new features and resolve production issues.",
    ],
  },
  {
    year: "Feb. 2024 — May 2024",
    role: "Front-End / Back-End Developer",
    company: "Cebu Technological University - Danao Campus",
    tags: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    bullets: [
      "Developed a secure <strong>library management system</strong> using <strong>PHP, MySQL, HTML, CSS, and JavaScript</strong>.",
      "Implemented a secure <strong>login and user authentication system</strong> for monitoring library user entry and exit records.",
      "Developed <strong>front-end and back-end features</strong> that improved staff workflow efficiency and enhanced data accuracy.",
      "Collaborated with the development team to <strong>test, debug, and improve system functionality</strong>.",
    ],
  },
  {
    year: "Feb. 2024 — Jul. 2024",
    role: "Front-End / Back-End Developer",
    company: "LOT Transfer Serbisyo Realty (Project-based)",
    tags: ["Electron", "JavaScript", "Desktop UI", "UX", "Backend Integration"],
    bullets: [
      "Developed a <strong>desktop application using Electron</strong> for client record management.",
      "Built <strong>frontend components</strong> and integrated backend services for efficient data handling.",
      "Collaborated with the backend developer to improve <strong>system reliability and performance</strong>.",
    ],
  },
];

export const heroLabels = {
  topLeft: "(FULL-STACK)",
  topRight: "(AVAILABLE FOR HIRE)",
  centerRight: ["CRAFTING DIGITAL", "EXPERIENCES"],
  bottomLeft: [
    "TRANSFORMING IDEAS INTO CODE",
    "BUILDING WEB & MOBILE APPS",
    "WITH REACT, NEXT.JS & NODE",
    "MEANINGFUL IMPACT",
  ],
  stackLabel: "TECH STACK:",
  stackItems: ["REACT", "NEXT.JS", "NODE"],
  cta: { text: "VIEW RECENT WORK", href: "#projects" },
  cv: {
    text: "Download CV",
    href: "/Carl_Anthony_Dayoc_Developer_Resume.pdf",
    mobileHref: "/CarlAnthonyDayoc_Resume.pdf",
  },
  scroll: "Scroll",
  subtitle: "( DEVELOPER )",
  photoAlt:
    "Side profile of Carl Anthony Dayoc in a black t-shirt, his face lit by warm light against a sage-grey wall",
};

// Section copy. Headings are split so one word can be set in the
// serif-italic accent: { before, accent, after }.
export const sectionCopy = {
  about: {
    eyebrow: "( About )",
    heading: {
      before: "I build applications that bring ",
      accent: "your ideas",
      after: " to life",
    },
    cta: "Get in touch",
  },
  services: {
    eyebrow: "( Services )",
    heading: { before: "Services", accent: "", after: "" },
    learnMore: "Learn more",
  },
  skills: {
    eyebrow: "( Skills )",
    heading: { before: "What I ", accent: "build", after: " with" },
    // {count} is replaced with the number of core skills
    intro:
      "{count} core technologies across six layers, each linked to the projects and jobs where I've actually used it.",
    filterLabel: "Filter technologies by category",
    allLabel: "All",
    usedInLabel: "Used in",
    placeSingular: "place",
    placePlural: "places",
    emptyUsedIn: "Not linked to a project yet",
    alsoLabel: "Also worked with:",
  },
  projects: {
    eyebrow: "( Selected work )",
    heading: { before: "Recent ", accent: "projects", after: "" },
    intro:
      "A curated selection of recent builds — from polished UI experiments to full-stack production applications.",
    featuredLabel: "Featured",
    projectLabel: "Project",
    defaultYear: "2025",
    defaultCategory: "Personal",
    liveSite: "Live site",
    liveShort: "Live",
    github: "GitHub",
    viewDetails: "View details",
    detail: {
      technologies: "Technologies",
      links: "Links",
      overview: "Overview",
      previous: "Previous project",
      next: "Next project",
      close: "Close project details",
      previousImage: "Previous image",
      nextImage: "Next image",
      goToImage: "Go to image",
      screenshot: "screenshot",
    },
  },
  process: {
    eyebrow: "( Process )",
    heading: { before: "My ", accent: "process", after: "" },
  },
  journey: {
    eyebrow: "( Experience )",
    heading: { before: "Where I've ", accent: "worked", after: "" },
    moreLabel: "More details",
  },
  contact: {
    eyebrow: "( Contact )",
    heading: { before: "Let's work ", accent: "together", after: "" },
    emailLabel: "Email me",
    socialsLabel: "Elsewhere",
    socials: { github: "GitHub", linkedin: "LinkedIn", twitter: "X (Twitter)" },
    form: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      success: "Message sent. I'll get back to you soon.",
      error: "Couldn't send that. Please try again, or email me directly.",
    },
  },
  footer: {
    copyright: "© 2026 Carl Anthony Dayoc",
    backToTop: "Back to top",
  },
};

export const lampCopy = {
  toLight: "Pull the lamp string to switch to light mode",
  toDark: "Pull the lamp string to switch to dark mode",
  hintOn: "Pull · lights on",
  hintOff: "Pull · lights off",
};

export const services = [
  {
    number: "01",
    title: "Web Development",
    icon: "Code",
    description:
      "Building high-performance, responsive websites with clean code and modern technologies that deliver exceptional user experiences.",
  },
  {
    number: "02",
    title: "UI/UX Design",
    icon: "Palette",
    description:
      "Crafting intuitive and visually stunning interfaces that engage users and drive conversions through thoughtful design.",
  },
  {
    number: "03",
    title: "Responsive Design",
    icon: "Smartphone",
    description:
      "Ensuring your website looks and functions perfectly across all devices, from mobile phones to large desktop screens.",
  },
  {
    number: "04",
    title: "Webflow Development",
    icon: "Globe",
    description:
      "Expert Webflow development transforming designs into pixel-perfect, fully animated, and CMS-driven websites.",
  },
];

export const stats = [
  { number: "1+", label: "YEARS EXPERIENCE" },
  { number: "6+", label: "PROJECTS DELIVERED" },
  { number: "15+", label: "TECHNOLOGIES" },
];

export const pullQuote =
  "I believe great code starts with understanding people, not just problems.";

export const process = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We start by understanding your vision, goals, and requirements. Through in-depth conversations, I map out the project scope, target audience, and technical needs to build a solid foundation.",
  },
  {
    number: "02",
    title: "Build & Iterate",
    description:
      "Development happens in focused sprints with regular check-ins. You see progress at every stage, provide feedback, and we refine together until the result exceeds expectations.",
  },
  {
    number: "03",
    title: "Launch & Support",
    description:
      "Once everything is polished and tested, we deploy. I provide documentation, training, and ongoing support to ensure your project thrives long after launch.",
  },
];
