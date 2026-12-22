export type RegionId =
  | "experience"
  | "erpica"
  | "tech"
  | "projects"
  | "identity";

export type NeuralNode = {
  id: string;
  label: string;
  shortLabel?: string;
  region: RegionId;
  x: number; // viewBox 0..820 aligned with lateral semi-3D brain silhouette
  y: number; // viewBox 0..550
  important?: boolean; // Coral #FF785A anchor node
  role: string;
  subtitle?: string;
  description: string;
  meta?: string[];
  status?: string;
  links?: { label: string; href: string; external?: boolean }[];
};

export const regions: Record<RegionId, { label: string; title: string; summary: string }> = {
  experience: {
    label: "Experience",
    title: "Professional Experience",
    summary: "Temflo Systems Private Limited — Software Developer working on Erpica ERP.",
  },
  erpica: {
    label: "Erpica ERP",
    title: "Erpica ERP & HRMS",
    summary: "Enterprise ERP initiative with HRMS module currently under development.",
  },
  tech: {
    label: "Tech Stack",
    title: "MERN & Backend Ecosystem",
    summary: "MongoDB, Express.js, React.js, Node.js, JavaScript, REST APIs and database ops.",
  },
  projects: {
    label: "Projects",
    title: "Projects & Innovation",
    summary: "Planora, JobSurge and TaskFlow built with verified practical stacks.",
  },
  identity: {
    label: "Identity",
    title: "Professional Identity",
    summary: "GitHub, LinkedIn and this interconnected portfolio.",
  },
};

export const neuralNodes: NeuralNode[] = [
  // ── Region A: Professional Experience (Frontal Lobe — Left) ───────────────
  {
    id: "temflo",
    label: "Temflo Systems",
    shortLabel: "Temflo Systems",
    region: "experience",
    x: 205,
    y: 192,
    important: true,
    role: "Employer · Current",
    subtitle: "Temflo Systems Private Limited",
    description:
      "Current employer where I contribute as a Software Developer on Erpica ERP from scratch.",
    meta: ["Joined: 07 December 2026", "Product: Erpica ERP", "Ecosystem: MERN Stack"],
    status: "Current Role",
  },
  {
    id: "swe-role",
    label: "Software Developer",
    shortLabel: "Software Dev",
    region: "experience",
    x: 162,
    y: 268,
    role: "Designation",
    subtitle: "Temflo Systems Pvt. Ltd.",
    description:
      "Architecture planning, 24 database schema specifications, HRMS policy & workflow design, and full-stack development.",
    meta: ["07 Dec 2026 — Present"],
  },

  // ── Region B: Erpica ERP (Central Core / Parietal Dome) ───────────────────
  {
    id: "erpica",
    label: "Erpica ERP",
    region: "erpica",
    x: 348,
    y: 198,
    important: true,
    role: "Enterprise Platform",
    subtitle: "Temflo Systems Pvt. Ltd.",
    description:
      "Comprehensive ERP platform centralizing organizational operations. The HRMS module is currently under development.",
    meta: ["24 Schema Specs", "HRMS: In Development", "MERN Ecosystem"],
    status: "In Development",
    links: [{ label: "Open Erpica Case Study", href: "/erpica", external: false }],
  },
  {
    id: "hrms",
    label: "HRMS Development",
    shortLabel: "HRMS Dev",
    region: "erpica",
    x: 392,
    y: 132,
    role: "Active Module",
    description:
      "Core human resources module covering employee records, attendance, leave, policy rules, shifts, daily status and approval workflows.",
    status: "Under Development",
  },
  {
    id: "attendance",
    label: "Attendance & Shifts",
    shortLabel: "Attendance",
    region: "erpica",
    x: 472,
    y: 118,
    role: "HRMS Area",
    description: "Punch-in/out calendar, team view, shift/roster rules and payroll-ready attendance summaries.",
    status: "Views Seen / Designing",
  },
  {
    id: "leave",
    label: "Leave & Policy",
    shortLabel: "Leave & Policy",
    region: "erpica",
    x: 486,
    y: 176,
    role: "HRMS Area",
    description: "Scope-based policy resolution, approval chains and append-only leave ledger design with idempotency.",
    status: "Designed",
  },
  {
    id: "hr-admin",
    label: "Daily Status & Admin",
    shortLabel: "HR Admin",
    region: "erpica",
    x: 282,
    y: 132,
    role: "HRMS Area",
    description: "Office/WFH/site daily status tracking, configurable status codes, holidays and delegations.",
    status: "Designing",
  },

  // ── Region C: Technology Ecosystem (MERN Cluster — Lower / Temporal) ──────
  {
    id: "react",
    label: "React.js",
    shortLabel: "React.js",
    region: "tech",
    x: 285,
    y: 288,
    important: true,
    role: "Frontend Library · MERN",
    description: "Component-driven interfaces, interactive workflows, dashboards and client state management.",
    meta: ["MERN Stack", "Used in: Erpica, Planora, TaskFlow"],
  },
  {
    id: "node",
    label: "Node.js",
    region: "tech",
    x: 386,
    y: 302,
    important: true,
    role: "Runtime · MERN",
    description: "Core server runtime powering APIs, background monitors, data pipelines and services.",
    meta: ["MERN Stack", "Used in: Erpica, Planora, JobSurge"],
  },
  {
    id: "mongodb",
    label: "MongoDB",
    region: "tech",
    x: 248,
    y: 356,
    role: "Database · MERN",
    description: "Document data modeling, Mongoose schemas, indexing and aggregation pipelines.",
    meta: ["MERN Stack", "Used in: Erpica, Planora"],
  },
  {
    id: "express",
    label: "Express.js",
    shortLabel: "Express.js",
    region: "tech",
    x: 332,
    y: 368,
    role: "Framework · MERN",
    description: "HTTP routing, middleware pipelines, JWT/OAuth auth guards and MVC controllers.",
    meta: ["MERN Stack", "Used in: Erpica, Planora, JobSurge"],
  },
  {
    id: "javascript",
    label: "JavaScript",
    shortLabel: "JavaScript",
    region: "tech",
    x: 196,
    y: 318,
    role: "Language",
    description: "Primary language spanning frontend interaction, backend APIs and tooling.",
  },
  {
    id: "rest-apis",
    label: "REST APIs",
    region: "tech",
    x: 470,
    y: 296,
    role: "API Architecture",
    description: "Structured resource endpoints with pagination, filtering, authentication and validation.",
  },
  {
    id: "backend-eng",
    label: "Backend Engineering",
    shortLabel: "Backend Eng.",
    region: "tech",
    x: 454,
    y: 364,
    role: "Discipline",
    description: "Server architecture, business rule separation, security headers and reliable API contracts.",
  },
  {
    id: "db-ops",
    label: "Database Operations",
    shortLabel: "DB Operations",
    region: "tech",
    x: 300,
    y: 416,
    role: "Data Layer",
    description: "Schema modeling, normalization, deduplication, retention rules and data integrity.",
  },

  // ── Region D: Projects & Innovation (Occipital Lobe — Right) ──────────────
  {
    id: "planora",
    label: "Planora",
    region: "projects",
    x: 602,
    y: 192,
    important: true,
    role: "Project · Smart Study Planner",
    subtitle: "AI Mentor & Productivity App",
    description:
      "Smart study planner with subjects, tasks, calendar, Pomodoro timer, analytics, achievements and Gemini AI mentor.",
    meta: ["React · Node · Express · MongoDB", "12 Pages · 25 REST Endpoints"],
    links: [
      { label: "Live Demo", href: "https://planora-studyplanner.vercel.app/", external: true },
      { label: "GitHub", href: "https://github.com/Kuldeeprajput08/study-planner", external: true },
      { label: "View Section", href: "#planora", external: false },
    ],
  },
  {
    id: "jobsurge",
    label: "JobSurge",
    region: "projects",
    x: 642,
    y: 274,
    important: true,
    role: "Project · Job Intelligence",
    subtitle: "AI-Assisted Job Discovery Platform",
    description:
      "Aggregates jobs from 11 sources (27+ govt portals) with deduplication, match scoring and Claude-assisted resume tailoring. Redirects to destination sites — does not auto-apply.",
    meta: ["Node.js · Express · REST · Claude API"],
    links: [
      { label: "GitHub", href: "https://github.com/Kuldeeprajput08/jobSurge", external: true },
      { label: "View Section", href: "#jobsurge", external: false },
    ],
  },
  {
    id: "taskflow",
    label: "TaskFlow",
    region: "projects",
    x: 590,
    y: 342,
    important: true,
    role: "Project · Task Management",
    subtitle: "Kanban Task Management Application",
    description:
      "Kanban-based task management application focused on structured visual workflow tracking.",
    meta: ["Details & link can be added anytime"],
    status: "In Ecosystem",
  },

  // ── Region E: Professional Identity (Cerebellum & Brainstem) ──────────────
  {
    id: "github",
    label: "GitHub",
    region: "identity",
    x: 540,
    y: 438,
    role: "Code Profile",
    subtitle: "github.com/Kuldeeprajput08",
    description: "Public repositories including Planora and JobSurge source code and documentation.",
    links: [{ label: "Open GitHub", href: "https://github.com/Kuldeeprajput08", external: true }],
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    region: "identity",
    x: 422,
    y: 478,
    role: "Professional Profile",
    subtitle: "linkedin.com/in/kuldeep-rajput08",
    description: "Career history, current Software Developer role at Temflo Systems and updates.",
    links: [{ label: "Open LinkedIn", href: "https://www.linkedin.com/in/kuldeep-rajput08/", external: true }],
  },
  {
    id: "portfolio",
    label: "Portfolio",
    region: "identity",
    x: 486,
    y: 405,
    role: "This Application",
    subtitle: "Interconnected Engineering Map",
    description: "Showcasing real screenshots, career timeline, interactive system diagrams and live project demos.",
    links: [
      { label: "Projects", href: "#projects", external: false },
      { label: "About", href: "#about", external: false },
    ],
  },
];

// Real semantic relationships across the ecosystem
export const cleanEdges: [string, string][] = [
  // Experience ↔ Erpica
  ["temflo", "swe-role"],
  ["temflo", "erpica"],
  ["swe-role", "erpica"],
  ["erpica", "hrms"],
  ["hrms", "attendance"],
  ["hrms", "leave"],
  ["hrms", "hr-admin"],
  ["erpica", "hr-admin"],
  ["attendance", "leave"],

  // Erpica ↔ MERN Ecosystem
  ["erpica", "mongodb"],
  ["erpica", "express"],
  ["erpica", "react"],
  ["erpica", "node"],
  ["erpica", "backend-eng"],
  ["erpica", "db-ops"],

  // MERN Cluster
  ["mongodb", "express"],
  ["express", "node"],
  ["node", "react"],
  ["react", "javascript"],
  ["node", "javascript"],
  ["node", "rest-apis"],
  ["express", "rest-apis"],
  ["node", "backend-eng"],
  ["express", "backend-eng"],
  ["mongodb", "db-ops"],
  ["db-ops", "backend-eng"],

  // Projects ↔ Actual Technologies
  ["planora", "react"],
  ["planora", "node"],
  ["planora", "express"],
  ["planora", "mongodb"],
  ["planora", "rest-apis"],

  ["jobsurge", "node"],
  ["jobsurge", "express"],
  ["jobsurge", "javascript"],
  ["jobsurge", "rest-apis"],
  ["jobsurge", "backend-eng"],

  ["taskflow", "react"],
  ["taskflow", "javascript"],

  // Identity links
  ["github", "planora"],
  ["github", "jobsurge"],
  ["github", "taskflow"],
  ["linkedin", "temflo"],
  ["linkedin", "swe-role"],
  ["portfolio", "github"],
  ["portfolio", "linkedin"],
  ["portfolio", "planora"],
  ["portfolio", "jobsurge"],
  ["portfolio", "erpica"],
];

export const nodeMap = new Map(neuralNodes.map((n) => [n.id, n]));

export function getNeighbors(nodeId: string): Set<string> {
  const s = new Set<string>([nodeId]);
  for (const [a, b] of cleanEdges) {
    if (a === nodeId) s.add(b);
    if (b === nodeId) s.add(a);
  }
  return s;
}

export function edgePath(a: NeuralNode, b: NeuralNode): string {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const bend = Math.min(28, len * 0.14) * ((a.x + b.y) % 2 === 0 ? 1 : -1);
  const cx = mx - (dy / len) * bend;
  const cy = my + (dx / len) * bend;
  return `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
}
