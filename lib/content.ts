export interface NavLink {
  label: string;
  href: string;
}

export interface PipelineNode {
  id: string;
  num: string;
  label: string;
  desc: string;
  colorType: "violet" | "coral" | "sun" | "lime";
  delayMs: number;
}

export interface StatItem {
  num: string;
  colorType: "lime" | "coral" | "sun" | "violet";
  label: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface FeaturedProject {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  desc: string;
  metrics: ProjectMetric[];
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  badge?: string;
  colorType: "violet" | "coral" | "green" | "amber";
  desc: string;
  tags: string[];
  repoUrl?: string;
}

export interface StackCategory {
  id: string;
  label: string;
  colorType: "violet" | "coral" | "lime" | "sun";
  items: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface BlogPost {
  title: string;
  url: string;
  pubDate: string;
}

export interface MentorshipItem {
  id: string;
  name: string;
  initials: string;
  subtitle: string;
  colorType: "violet" | "coral" | "green" | "amber";
  desc: string;
  reactions: number;
  comments: number;
  linkedinUrl: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "Mentorship", href: "#mentorship" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
];

export const HERO_CONTENT = {
  eyebrow: "Full-Stack Software Engineer · Senior Associate",
  headlinePrefix: "I turn manual work into ",
  headlineAccent: "systems that run themselves.",
  subhead:
    "Full-Stack Software Engineer and Senior Associate at Kalvium. I architected Ferry to scale interview operations across ~7,500 candidates, and I build high-throughput web platforms and multi-agent AI pipelines.",
  primaryCta: { label: "Explore Ferry & Work", href: "#work" },
  secondaryCta: { label: "GitHub ↗", href: "https://github.com/Abhi0049k" },
};

export const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "01",
    num: "01",
    label: "Gather",
    desc: "Ingest signals from calendars, job feeds, tickets, and recruiter queues.",
    colorType: "violet",
    delayMs: 100,
  },
  {
    id: "02",
    num: "02",
    label: "Reason",
    desc: "Agents and rules lock state, rank priorities, and validate constraints.",
    colorType: "coral",
    delayMs: 500,
  },
  {
    id: "03",
    num: "03",
    label: "Automate",
    desc: "Scheduling, routing, and generation run asynchronously without manual glue.",
    colorType: "sun",
    delayMs: 900,
  },
  {
    id: "04",
    num: "04",
    label: "Ship",
    desc: "Results land in Google Calendar, social feeds, Discord, or a live sandbox.",
    colorType: "lime",
    delayMs: 1300,
  },
];

export const STATS_DATA: StatItem[] = [
  {
    num: "7,500+",
    colorType: "lime",
    label: "candidates scaled through Ferry across multi-round interview pipelines",
  },
  {
    num: "93%",
    colorType: "coral",
    label: "cut in scheduling latency — ~15 minutes down to under 1 minute per candidate",
  },
  {
    num: "10+",
    colorType: "sun",
    label: "open-source repositories contributed to across Hacktoberfest, SWOC & GSSoC",
  },
  {
    num: "100+",
    colorType: "violet",
    label: "BCA students mentored in DSA & React alongside 50+ mock technical interviews",
  },
];

export const FEATURED_PROJECT: FeaturedProject = {
  id: "01",
  eyebrow: "Flagship Platform · Kalvium Production",
  title: "Ferry",
  subtitle: "Full-Stack Recruitment & Interview Operations Platform",
  desc: "Architected and deployed Ferry at Kalvium to replace legacy Google Sheets, manual calendar coordination, and ad-hoc Google Apps Scripts. Built for multi-recruiter concurrency with single-click booking, automated calendar/Meet dispatch, and end-to-end hiring lifecycle tooling.",
  metrics: [
    { value: "~7,500", label: "Candidates scaled" },
    { value: "~93%", label: "Latency reduction" },
    { value: "~800ms", label: "Async calendar dispatch" },
    { value: "0", label: "Double-bookings" },
  ],
  highlights: [
    "Engineered SlotBookingLock using PostgreSQL lease TTLs to eliminate concurrency race conditions and double-booking across simultaneous recruiter sessions.",
    "Designed a decoupled asynchronous calendar relay engine (~800ms dispatch) integrating Google Calendar and Google Meet APIs with immediate database state updates.",
    "Built dynamic multi-stage Kanban boards, RBAC (Admin, Recruiter, Panelist, Viewer), structured 1–5 scoring rubrics, and automated candidate cooldown rules.",
  ],
  tags: [
    "Next.js 14",
    "TypeScript",
    "Prisma ORM",
    "Supabase PostgreSQL",
    "Clerk SSO",
    "Google Calendar API",
    "Distributed Locking",
    "RBAC",
  ],
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "02",
    title: "Regardless",
    badge: "AI Content Pipeline",
    colorType: "coral",
    desc: "Autonomous multi-platform social media publishing workspace that turns live tech news feeds (Tavily Search API) into dynamic 1080×1350 visual carousels using MiniMax M2.7 via Ollama Cloud. Features an in-memory Satori slide engine (@vercel/og + sharp) with zero external network roundtrips, multi-platform OAuth dispatch to Instagram, LinkedIn, and Pinterest via Composio SDK, Kanban scheduling (@dnd-kit), and Vercel Cron.",
    tags: [
      "Next.js 14",
      "TypeScript",
      "Prisma",
      "Composio",
      "Ollama",
      "Satori",
      "Vercel Cron",
    ],
    repoUrl: "https://github.com/Abhi0049k/regardless",
  },
  {
    id: "03",
    title: "Fabricate",
    badge: "Multi-Agent System",
    colorType: "amber",
    desc: "4-stage multi-agent website generator (RefinementAgent, TasteAgent, LayoutAgent, CodeWriterAgent) powered by Google ADK and local Ollama models. Uses Human-in-the-Loop refinement and isolated E2B sandboxes to generate, validate, build, and preview complete React applications in real time.",
    tags: [
      "Python",
      "FastAPI",
      "Google ADK",
      "Ollama",
      "E2B Sandboxes",
      "Multi-Agent",
    ],
    repoUrl: "https://github.com/Abhi0049k/Fabricate",
  },
  {
    id: "04",
    title: "Autonomous Support Triage Agent",
    badge: "Ranked #316 / 2,002 Globally",
    colorType: "green",
    desc: "Built for the HackerRank Orchestrate Hackathon. A terminal-based offline AI triage agent powered by Llama 3.2 via Ollama (zero API cost) with a custom PageIndex RAG framework for structured document traversal and keyword tone-matching. Autonomously processed 29 real support tickets with grounded response routing and safe fraud escalation.",
    tags: ["Llama 3.2", "Ollama", "Redis", "Python", "PageIndex RAG"],
    repoUrl: "https://github.com/Abhi0049k/Orchestrate",
  },
  {
    id: "05",
    title: "Placement Dashboard",
    badge: "Internal Tooling",
    colorType: "violet",
    desc: "A Google Workspace Studio flow that reads placement and internship emails as they arrive, extracts company, role, and offer details plus attached documents, and appends them straight to a live sheet students use directly — automatically updating roles to 'selected' or removing closed listings.",
    tags: [
      "Google Workspace Studio",
      "Google Sheets",
      "Email Parsing",
      "Workflow Automation",
    ],
  },
  {
    id: "06",
    title: "Student Progress & CGPA Pipeline",
    badge: "Internal Tooling",
    colorType: "coral",
    desc: "Automated a Google Sheets-based student progress tracking system using Google Apps Script, enabling centralized cohort reporting, automated CGPA tracking, and personalized student email updates without manual spreadsheet overhead.",
    tags: [
      "Google Apps Script",
      "Google Sheets",
      "Email Automation",
      "Reporting",
    ],
  },
  {
    id: "07",
    title: "Hermes Automations",
    badge: "Autonomous Bots",
    colorType: "violet",
    desc: "Daily autonomous bots that scrape job boards and trending-product feeds, reason over what is worth surfacing, and deliver a clean digest to Discord every morning — no cron babysitting required.",
    tags: ["Workflow Automation", "Discord API", "Cron", "AI Agents"],
  },
];

export const FEATURED_POSTS: BlogPost[] = [
  {
    title:
      "Integrating Hermes Agent with Discord: A Step-by-Step Guide (Two-Way and One-Way)",
    url: "https://mangalam0015k.medium.com/integrating-hermes-agent-with-discord-a-step-by-step-guide-two-way-and-one-way-ae99ea4cae12",
    pubDate: "Jul 11, 2026",
  },
  {
    title:
      "Lessons from Building an Expense Tracker: File I/O, Error Handling & Circular Imports in Python",
    url: "https://medium.com/@mangalam0015k/lessons-from-building-an-expense-tracker-file-i-o-error-handling-circular-imports-in-python-d4d3c0849105",
    pubDate: "May 25, 2025",
  },
  {
    title:
      "Mastering Multi-File C++ Projects: Organize, Guard, and Compile",
    url: "https://mangalam0015k.medium.com/mastering-multi-file-c-projects-organize-guard-and-compile-f43fb9efa553",
    pubDate: "Apr 26, 2025",
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "languages",
    label: "Languages",
    colorType: "violet",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Python",
      "C++",
      "SQL",
      "Google Apps Script",
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    colorType: "coral",
    items: [
      "Next.js 14 (App Router)",
      "React.js",
      "Tailwind CSS",
      "Radix UI",
      "HTML5 / CSS3",
    ],
  },
  {
    id: "backend-data",
    label: "Backend & Databases",
    colorType: "lime",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Prisma ORM",
      "Next.js Server Actions",
      "PostgreSQL (Supabase)",
      "Redis",
      "MongoDB",
      "ChromaDB",
    ],
  },
  {
    id: "ai-ml",
    label: "AI / Agents",
    colorType: "sun",
    items: [
      "Ollama",
      "LangChain",
      "LangGraph",
      "Google ADK",
      "Gemini API",
      "Hugging Face",
      "RAG Pipelines",
      "Multi-Agent Systems",
    ],
  },
  {
    id: "devops-practices",
    label: "DevOps & Systems",
    colorType: "violet",
    items: [
      "AWS (EC2)",
      "Docker",
      "GitHub Actions (CI/CD)",
      "Vercel",
      "E2B Sandboxes",
      "Clerk SSO",
      "Firebase",
      "Appwrite",
      "n8n",
      "Kestra",
      "Google Calendar API",
      "Distributed Concurrency Locking",
      "RBAC",
    ],
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "About",
  headline: "Full-stack engineer by build, mentor at heart.",
  paragraphs: [
    "I'm a Full-Stack Software Engineer and Senior Associate at Kalvium with 2+ years of hands-on experience building high-throughput web applications, internal operations platforms, and AI systems.",
    "After starting at Kalvium as a Technical Mentor Intern and moving full-time into Technical Mentor (mentoring 100+ BCA students in DSA and React), I transitioned into Senior Associate — where I architected and deployed Ferry to replace legacy spreadsheet workflows and scale hiring across ~7,500 candidates.",
    "Outside work, I contribute to open source (10+ repos across Hacktoberfest, SWOC, and GSSoC) and build multi-agent AI pipelines. Based in Coimbatore, Tamil Nadu.",
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "University of Mysore · May 2024 – May 2027",
    prior: "Diploma in Computer Science · Government Leather Institute, Agra",
  },
  openSourceSummary:
    "Contributor to 10+ open-source repositories (React, Firebase, Appwrite, Next.js) across Hacktoberfest, SWOC & GSSoC — earned 6 Hacktoberfest 2025 badges & Supercontributor recognition.",
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "Senior Associate",
    org: "Kalvium",
    location: "Coimbatore, TN",
    period: "Current",
    current: true,
    bullets: [
      "Architected and deployed Ferry (Next.js 14, Prisma, Supabase PostgreSQL, Clerk SSO), replacing legacy Google Sheets and cutting interview scheduling latency by ~93% across ~7,500 candidates.",
      "Engineered PostgreSQL lease-TTL slot locks (SlotBookingLock), an ~800ms async Google Calendar/Meet relay engine, dynamic Kanban boards, RBAC, and 1–5 scoring rubrics.",
    ],
  },
  {
    role: "Technical Mentor",
    org: "Kalvium",
    location: "Coimbatore, TN",
    period: "From Aug 2024",
    bullets: [
      "Transitioned full-time after internship; mentored 100+ BCA students in Data Structures & Algorithms and React.js across multiple cohorts.",
      "Designed technical assessments, learning notes, batch schedules, and internal automation pipelines for student progress and placements.",
    ],
  },
  {
    role: "Technical Mentor (Internship)",
    org: "Kalvium",
    location: "Coimbatore, TN",
    period: "Mar 2024 – Aug 2024",
    bullets: [
      "Conducted 50+ mock technical interviews and built centralized DSA learning notes across 3 concurrent batches.",
    ],
  },
  {
    role: "Full-Stack Engineering Trainee & Prompt Engineering Intern",
    org: "Masai School",
    location: "Bengaluru, KA",
    period: "Nov 2022 – Feb 2024",
    bullets: [
      "Solved 570+ DSA problems and led full-stack Node.js, Express, and React projects alongside prompt engineering workflows.",
    ],
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  { title: "Claude Code in Action", issuer: "Anthropic" },
  { title: "Generative AI with LangChain & HuggingFace", issuer: "Udemy" },
  { title: "Kestra Fundamentals", issuer: "Kestra Academy" },
  { title: "Introduction to Large Language Models", issuer: "Google / Coursera" },
  { title: "Software Engineering Job Simulation", issuer: "J.P. Morgan · Forage" },
  { title: "Hacktoberfest 2025 Supercontributor", issuer: "6 Badges" },
];

export const CONTACT_CONTENT = {
  headline: "Let's build\nsomething that runs itself.",
  paragraph:
    "Open to full-stack engineering roles, internal platforms, and agentic AI systems — let's talk.",
  email: "mangalam0015k@gmail.com",
  linkedinUrl: "https://linkedin.com/in/mangalam-kumar/",
  githubUrl: "https://github.com/Abhi0049k",
};

export const FOOTER_CONTENT = {
  copyright: "© 2026 Mangalam Kumar",
  tagline: "Built with agents, edited by hand",
};

export const MENTORSHIP_CONTENT = {
  eyebrow: "Mentorship",
  headline: "Guided them through Hacktoberfest — they shipped.",
  note: "Two students I mentored through Hacktoberfest 2025, from first PR to completion.",
};

export const MENTORSHIP_DATA: MentorshipItem[] = [
  {
    id: "01",
    name: "Rahul R R",
    initials: "RR",
    subtitle: "Hacktoberfest 2025 · Open Source",
    colorType: "violet",
    desc: `🌟 Hacktoberfest 2025: Completed with all badges + Super Contributor! 🌟\n\nThis October, I decided to step into open source a bit late, but definitely worth it! Despite the late start, I managed to dedicate time consistently and contribute meaningfully to multiple projects, earning all Hacktoberfest badges and the Super Contributor tier.\n\nA huge shoutout to my mentor Mangalam Kumar for guiding me throughout this journey — your support made all the difference.`,
    reactions: 30,
    comments: 2,
    linkedinUrl:
      "https://www.linkedin.com/posts/rahul-r-r_hacktoberfest2025-opensource-developercommunity-ugcPost-7391717986639851521-dvbv/",
  },
  {
    id: "02",
    name: "Vishal Muthukumar",
    initials: "VM",
    subtitle: "Hacktoberfest 2025 · Open Source",
    colorType: "coral",
    desc: `Finally jumped into Hacktoberfest '25 – and what a ride it was! I'll be honest, I started late — just before the last week of Hacktoberfest 2025. But something clicked, and I decided to give open source a proper shot.\n\nNone of this would've happened without Rahul RR and Mangalam Kumar, who kept pushing me to actually do it instead of procrastinating. That support made the difference.\n\nStarting late turned out to be fine. You don't need the whole month. You just need to start.`,
    reactions: 25,
    comments: 2,
    linkedinUrl:
      "https://www.linkedin.com/posts/vishal-muthukumar_hacktoberfest2025-opensource-devjourney-ugcPost-7392931237222305792-S8QH/",
  },
];
