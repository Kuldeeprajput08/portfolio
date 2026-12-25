export type CategoryId =
  | "backend"
  | "frontend"
  | "database"
  | "engineering"
  | "projects";

export type NetworkMode = "all" | "technologies" | "projects" | "engineering" | "experience";

export type NeuralNode = {
  id: string;
  name: string;
  shortLabel?: string;
  category: CategoryId;
  description: string;
  experience: string;
  relatedProjects: string[]; // node IDs of project nodes
  relatedTechnologies: string[]; // IDs shown cleanly in panel
  inExperience?: boolean; // used directly in Temflo Systems / Narba Consulting roles
  important?: boolean;
  status?: string;
  /** Initial placement on the brain hemisphere (unit direction scaled onto cortex) */
  brainDir: [number, number, number];
  /** Expanded 3D constellation coordinate when transformed into the neural network */
  netPos: [number, number, number];
  links?: { label: string; href: string; external?: boolean }[];
};

export const categoryMeta: Record<
  CategoryId,
  { label: string; color: string; glow: string; summary: string }
> = {
  backend: {
    label: "Backend",
    color: "#36d9d0",
    glow: "#6eece5",
    summary: "Server-side runtimes, APIs, access control and deterministic business logic.",
  },
  frontend: {
    label: "Frontend",
    color: "#6a9cff",
    glow: "#9bbcff",
    summary: "Component-based interfaces, state flows and responsive browser experiences.",
  },
  database: {
    label: "Database",
    color: "#a68bff",
    glow: "#c6b4ff",
    summary: "Document and relational storage, schema design, indexing and data integrity.",
  },
  engineering: {
    label: "Engineering",
    color: "#f06dc5",
    glow: "#f6a4da",
    summary: "Architecture patterns, security hardening, multi-tenancy and workflow modeling.",
  },
  projects: {
    label: "Projects",
    color: "#ff9b60",
    glow: "#ffc099",
    summary: "Enterprise HRMS and independent full-stack applications.",
  },
};

export const networkModes: { id: NetworkMode; label: string; hint: string }[] = [
  { id: "technologies", label: "Technologies", hint: "Backend, frontend and database stack" },
  { id: "projects", label: "Projects", hint: "Erpica, Planora and JobSurge with their connected stack" },
  { id: "engineering", label: "Engineering", hint: "Architecture, workflows, security and system design" },
  { id: "experience", label: "Experience", hint: "Applied directly in Temflo Systems & Narba Consulting roles" },
];

export const neuralNodes: NeuralNode[] = [
  // ── Backend (6) ──────────────────────────────────────────────────────────
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    important: true,
    inExperience: true,
    description:
      "Backend runtime used for server-side application development, API services and asynchronous data pipelines.",
    experience:
      "Built REST backend services during my 1-year internship at Narba Consulting, powered Planora's 25 API endpoints and JobSurge's 10-source concurrent job aggregator.",
    relatedProjects: ["erpica", "planora", "jobsurge"],
    relatedTechnologies: ["expressjs", "rest-apis", "mongodb", "api-integration"],
    brainDir: [0.85, 0.25, 0.48],
    netPos: [-0.95, 0.72, 0.52],
  },
  {
    id: "expressjs",
    name: "Express.js",
    category: "backend",
    important: true,
    inExperience: true,
    description:
      "HTTP routing and middleware framework structured around layered MVC controllers and error handling.",
    experience:
      "Structured invoicing, customer and billing routes at Narba Consulting, and wired middleware pipelines across Planora and JobSurge.",
    relatedProjects: ["erpica", "planora", "jobsurge"],
    relatedTechnologies: ["nodejs", "rest-apis", "authentication", "authorization"],
    brainDir: [0.92, -0.02, 0.34],
    netPos: [-1.42, 0.14, 0.78],
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "backend",
    important: true,
    inExperience: true,
    description:
      "Structured resource contracts with validation, filtering, pagination and clear frontend-backend boundaries.",
    experience:
      "Defined invoicing & billing API contracts with frontend and product teams at Narba; shipped 25 endpoints in Planora and multi-source feed APIs in JobSurge.",
    relatedProjects: ["erpica", "planora", "jobsurge"],
    relatedTechnologies: ["nodejs", "expressjs", "api-integration", "reactjs"],
    brainDir: [0.88, 0.48, 0.12],
    netPos: [-0.42, 1.05, 0.28],
  },
  {
    id: "authentication",
    name: "Authentication",
    shortLabel: "AuthN",
    category: "backend",
    inExperience: true,
    description:
      "Verifying user identity with salted bcrypt hashes, signed JWTs in httpOnly cookies and OAuth2 flows.",
    experience:
      "Implemented JWT + bcrypt + httpOnly cookie sessions in Planora and Google OAuth2 sign-in in JobSurge.",
    relatedProjects: ["planora", "jobsurge"],
    relatedTechnologies: ["security", "authorization", "expressjs"],
    brainDir: [0.76, -0.28, 0.62],
    netPos: [-1.62, -0.64, 0.32],
  },
  {
    id: "authorization",
    name: "Authorization",
    shortLabel: "RBAC / AuthZ",
    category: "backend",
    inExperience: true,
    description:
      "Role-based access control and granular permission guards enforcing what each user can view or mutate.",
    experience:
      "Designed and implemented 3-role RBAC (Owner, Admin, Member) with shared permission-check middleware across 5 modules at Narba Consulting.",
    relatedProjects: ["erpica"],
    relatedTechnologies: ["authentication", "security", "multi-tenant"],
    brainDir: [0.68, 0.1, 0.72],
    netPos: [-1.08, -0.82, -0.45],
  },
  {
    id: "business-logic",
    name: "Business Logic",
    category: "backend",
    inExperience: true,
    description:
      "Translating complex operational and regulatory rules into predictable, testable backend services.",
    experience:
      "Engineered GST splits (CGST/SGST/IGST) and HSN/SAC mapping at Narba; designed attendance punch, break, regularization and leave ledger rules for Erpica.",
    relatedProjects: ["erpica", "jobsurge"],
    relatedTechnologies: ["application-workflows", "database-modeling", "system-design"],
    brainDir: [0.9, 0.2, -0.18],
    netPos: [-0.28, -0.28, 0.92],
  },

  // ── Frontend (4) ─────────────────────────────────────────────────────────
  {
    id: "reactjs",
    name: "React.js",
    category: "frontend",
    important: true,
    inExperience: true,
    description:
      "Component-based UI library used to build multi-page dashboards, forms, workflows and interactive tools.",
    experience:
      "Built Planora's 12-page study planner UI with React Router & Axios, and contribute to frontend-connected HRMS flows on Erpica.",
    relatedProjects: ["erpica", "planora"],
    relatedTechnologies: ["javascript", "ui-architecture", "interactive-interfaces", "rest-apis"],
    brainDir: [0.76, 0.56, -0.34],
    netPos: [0.78, 0.96, 0.58],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    important: true,
    inExperience: true,
    description:
      "Core ES6+ language spanning browser interfaces, Node.js APIs, async orchestration and data pipelines.",
    experience:
      "Primary language used every day across Temflo Systems, Narba Consulting, Planora and JobSurge.",
    relatedProjects: ["erpica", "planora", "jobsurge"],
    relatedTechnologies: ["reactjs", "nodejs", "interactive-interfaces"],
    brainDir: [0.84, 0.34, -0.5],
    netPos: [1.34, 0.44, 0.46],
  },
  {
    id: "ui-architecture",
    name: "UI Architecture",
    shortLabel: "UI Arch",
    category: "frontend",
    description:
      "Reusable component structures, responsive Tailwind layouts, routing hierarchy and state organization.",
    experience:
      "Structured Planora's dashboard layouts, JobSurge's multi-filter feed and Erpica's modular role-based screens.",
    relatedProjects: ["erpica", "planora", "jobsurge"],
    relatedTechnologies: ["reactjs", "interactive-interfaces", "javascript"],
    brainDir: [0.68, 0.66, -0.14],
    netPos: [0.58, 1.38, -0.25],
  },
  {
    id: "interactive-interfaces",
    name: "Interactive Interfaces",
    shortLabel: "Interactive UI",
    category: "frontend",
    description:
      "Dynamic filtering, calendars, timers, live dashboards and feedback-rich controls aligned with API state.",
    experience:
      "Built Pomodoro sessions, analytics charts, achievement filters in Planora and multi-criteria filtering in JobSurge.",
    relatedProjects: ["planora", "jobsurge", "erpica"],
    relatedTechnologies: ["reactjs", "ui-architecture", "javascript"],
    brainDir: [0.72, 0.46, -0.68],
    netPos: [1.58, 0.92, -0.35],
  },

  // ── Database (4) ─────────────────────────────────────────────────────────
  {
    id: "mongodb",
    name: "MongoDB",
    category: "database",
    important: true,
    inExperience: true,
    description:
      "Document database used for multi-tenant SaaS collections, indexing and Atlas-hosted production apps.",
    experience:
      "Used at Narba Consulting for invoicing SaaS data, deployed 6 models on MongoDB Atlas for Planora, and working with MERN modeling for Erpica.",
    relatedProjects: ["erpica", "planora"],
    relatedTechnologies: ["mongoose", "database-modeling", "nodejs"],
    brainDir: [0.88, -0.34, 0.24],
    netPos: [-0.55, -1.18, 0.48],
  },
  {
    id: "mongoose",
    name: "Mongoose",
    category: "database",
    inExperience: true,
    description:
      "Object Data Modeling library for MongoDB enforcing schema validation, references, hooks and queries.",
    experience:
      "Modeled 6 Planora collections (users, tasks, subjects, sessions, notes, AI logs) and multi-tenant SaaS entities during backend internship.",
    relatedProjects: ["erpica", "planora"],
    relatedTechnologies: ["mongodb", "database-modeling", "expressjs"],
    brainDir: [0.94, -0.28, -0.06],
    netPos: [-0.08, -1.42, 0.14],
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "database",
    description:
      "Relational database fundamentals including normalized tables, joins and structured SQL queries.",
    experience:
      "Studied and applied during B.Tech Computer Science (CGPA 8.10) alongside early PHP/web development projects.",
    relatedProjects: [],
    relatedTechnologies: ["database-modeling", "data-processing"],
    brainDir: [0.78, -0.52, -0.32],
    netPos: [0.62, -1.42, -0.32],
  },
  {
    id: "database-modeling",
    name: "Database Modeling",
    shortLabel: "DB Modeling",
    category: "database",
    important: true,
    inExperience: true,
    description:
      "Designing relationships, validation rules, indexing strategies, versioning and immutable ledgers.",
    experience:
      "Authored 24 HRMS database schema specifications for Erpica, including an append-only leave ledger with idempotency and reconciliation.",
    relatedProjects: ["erpica", "planora"],
    relatedTechnologies: ["mongodb", "mongoose", "mysql", "system-design"],
    brainDir: [0.82, -0.42, -0.52],
    netPos: [0.18, -0.96, -0.68],
  },

  // ── Engineering (6) ──────────────────────────────────────────────────────
  {
    id: "multi-tenant",
    name: "Multi-Tenant Architecture",
    shortLabel: "Multi-Tenant",
    category: "engineering",
    important: true,
    inExperience: true,
    description:
      "Company-scoped data structures, hierarchical policy resolution and organization-level access boundaries.",
    experience:
      "Contributed to a multi-tenant GST SaaS at Narba Consulting and designed scope-based HRMS policy resolution (company, site, department, designation, employee) for Erpica.",
    relatedProjects: ["erpica"],
    relatedTechnologies: ["authorization", "system-design", "database-modeling"],
    brainDir: [0.58, 0.52, 0.62],
    netPos: [-0.28, 0.42, -1.06],
  },
  {
    id: "api-integration",
    name: "API Integration",
    shortLabel: "API Integr.",
    category: "engineering",
    inExperience: true,
    description:
      "Connecting external AI models, OAuth providers, job sources and frontend clients reliably.",
    experience:
      "Integrated Google Gemini API (with usage logging) in Planora, Anthropic Claude API + 10-source Provider Registry in JobSurge, and frontend-backend contracts at Narba.",
    relatedProjects: ["planora", "jobsurge"],
    relatedTechnologies: ["rest-apis", "nodejs", "data-processing"],
    brainDir: [0.7, -0.02, -0.68],
    netPos: [1.05, -0.46, -0.62],
  },
  {
    id: "application-workflows",
    name: "Application Workflows",
    shortLabel: "Workflows",
    category: "engineering",
    inExperience: true,
    description:
      "End-to-end stateful lifecycles covering submissions, validations, multi-step approvals and history.",
    experience:
      "Designed attendance, leave, daily status and regularization workflows for Erpica HRMS, plus study planning & billing lifecycles.",
    relatedProjects: ["erpica", "planora"],
    relatedTechnologies: ["business-logic", "system-design", "multi-tenant"],
    brainDir: [0.62, 0.3, 0.32],
    netPos: [-0.92, 0.25, -0.92],
  },
  {
    id: "system-design",
    name: "System Design",
    category: "engineering",
    important: true,
    inExperience: true,
    description:
      "Module ownership boundaries, fault isolation, auditability and clean contracts across services.",
    experience:
      "Defined data ownership boundaries across Leave, Attendance, Daily Status and Payroll in Erpica; isolated provider failures in JobSurge using Promise.allSettled().",
    relatedProjects: ["erpica", "jobsurge", "planora"],
    relatedTechnologies: ["multi-tenant", "database-modeling", "application-workflows"],
    brainDir: [0.56, 0.72, 0.16],
    netPos: [-0.1, 0.92, -0.82],
  },
  {
    id: "security",
    name: "Security",
    category: "engineering",
    inExperience: true,
    description:
      "Defense-in-depth using Helmet headers, rate limiting, NoSQL sanitization, password hashing and RBAC.",
    experience:
      "Applied Helmet, rate limiting, bcrypt, httpOnly JWT cookies and sanitization in Planora; built RBAC permission middleware at Narba Consulting.",
    relatedProjects: ["planora", "jobsurge", "erpica"],
    relatedTechnologies: ["authentication", "authorization", "expressjs"],
    brainDir: [0.64, -0.44, 0.42],
    netPos: [-1.42, -0.15, -0.58],
  },
  {
    id: "data-processing",
    name: "Data Processing",
    shortLabel: "Data Pipe.",
    category: "engineering",
    description:
      "Concurrent fetching, normalization, deterministic deduplication, scoring and summary aggregation.",
    experience:
      "Engineered JobSurge's 3-tier deduplication (URL, company+title key, content hash) and weighted match scoring across 11 sources covering 27+ portals.",
    relatedProjects: ["jobsurge"],
    relatedTechnologies: ["api-integration", "nodejs", "database-modeling"],
    brainDir: [0.74, -0.32, -0.64],
    netPos: [1.18, -0.88, 0.34],
  },

  // ── Projects (3) ─────────────────────────────────────────────────────────
  {
    id: "erpica",
    name: "Erpica",
    category: "projects",
    important: true,
    inExperience: true,
    status: "In Development · Temflo Systems",
    description:
      "Enterprise HRMS platform within a broader ERP initiative covering attendance, leave, daily status, policies and workforce scheduling.",
    experience:
      "Working as a Software Developer at Temflo Systems (joined 07 Dec 2026) — designed 24 schema specifications, scope-based policy rules, workflows and an append-only leave ledger.",
    relatedProjects: [],
    relatedTechnologies: ["nodejs", "expressjs", "reactjs", "mongodb", "database-modeling", "multi-tenant", "application-workflows"],
    brainDir: [0.46, 0.78, -0.05],
    netPos: [0.0, 0.18, 0.0],
    links: [
      { label: "Open Case Study", href: "/erpica", external: false },
      { label: "View Section", href: "#erpica", external: false },
    ],
  },
  {
    id: "planora",
    name: "Planora",
    category: "projects",
    important: true,
    status: "Live · Independent Project",
    description:
      "Smart study planner with AI mentor, tasks, subjects, calendar, Pomodoro timer, analytics and achievements.",
    experience:
      "12 React pages, 25 REST endpoints, 6 MongoDB models, JWT httpOnly auth, Helmet, rate limiting and Gemini API usage logging. Deployed on Atlas, Render and Vercel.",
    relatedProjects: [],
    relatedTechnologies: ["reactjs", "nodejs", "expressjs", "mongodb", "authentication", "security", "api-integration"],
    brainDir: [0.58, 0.16, -0.78],
    netPos: [1.08, 0.08, 1.05],
    links: [
      { label: "Live App", href: "https://planora-studyplanner.vercel.app/", external: true },
      { label: "GitHub", href: "https://github.com/Kuldeeprajput08/study-planner", external: true },
      { label: "View Section", href: "#planora", external: false },
    ],
  },
  {
    id: "jobsurge",
    name: "JobSurge",
    category: "projects",
    important: true,
    status: "Independent Project",
    description:
      "Job intelligence platform aggregating 11 sources (27+ govt portals) with normalization, deduplication and Claude-powered resume tailoring.",
    experience:
      "Built concurrent Provider Registry with Promise.allSettled(), 3-tier deduplication, Google OAuth2 and Claude API .docx generation with deterministic fallback.",
    relatedProjects: [],
    relatedTechnologies: ["nodejs", "expressjs", "javascript", "rest-apis", "api-integration", "data-processing"],
    brainDir: [0.64, -0.14, -0.82],
    netPos: [1.46, -0.34, -0.14],
    links: [
      { label: "GitHub", href: "https://github.com/Kuldeeprajput08/jobSurge", external: true },
      { label: "View Section", href: "#jobsurge", external: false },
    ],
  },
];

// Grounded, verified relationships between nodes
export const neuralEdges: [string, string][] = [
  // Core Backend cluster
  ["nodejs", "expressjs"],
  ["nodejs", "rest-apis"],
  ["nodejs", "javascript"],
  ["expressjs", "rest-apis"],
  ["expressjs", "authentication"],
  ["expressjs", "authorization"],
  ["expressjs", "business-logic"],
  ["authentication", "authorization"],
  ["authentication", "security"],
  ["authorization", "security"],
  ["authorization", "multi-tenant"],
  ["business-logic", "application-workflows"],
  ["business-logic", "system-design"],

  // Frontend cluster
  ["reactjs", "javascript"],
  ["reactjs", "ui-architecture"],
  ["reactjs", "interactive-interfaces"],
  ["reactjs", "rest-apis"],
  ["ui-architecture", "interactive-interfaces"],
  ["javascript", "interactive-interfaces"],

  // Database cluster
  ["mongodb", "mongoose"],
  ["mongodb", "database-modeling"],
  ["mongoose", "database-modeling"],
  ["mongoose", "nodejs"],
  ["mysql", "database-modeling"],
  ["database-modeling", "system-design"],
  ["database-modeling", "data-processing"],

  // Engineering links
  ["multi-tenant", "system-design"],
  ["multi-tenant", "database-modeling"],
  ["system-design", "application-workflows"],
  ["api-integration", "rest-apis"],
  ["api-integration", "data-processing"],
  ["api-integration", "nodejs"],
  ["security", "expressjs"],

  // Erpica links
  ["erpica", "nodejs"],
  ["erpica", "expressjs"],
  ["erpica", "reactjs"],
  ["erpica", "mongodb"],
  ["erpica", "database-modeling"],
  ["erpica", "multi-tenant"],
  ["erpica", "application-workflows"],
  ["erpica", "business-logic"],
  ["erpica", "authorization"],
  ["erpica", "system-design"],

  // Planora links
  ["planora", "reactjs"],
  ["planora", "nodejs"],
  ["planora", "expressjs"],
  ["planora", "mongodb"],
  ["planora", "mongoose"],
  ["planora", "rest-apis"],
  ["planora", "authentication"],
  ["planora", "security"],
  ["planora", "api-integration"],
  ["planora", "interactive-interfaces"],

  // JobSurge links
  ["jobsurge", "nodejs"],
  ["jobsurge", "expressjs"],
  ["jobsurge", "javascript"],
  ["jobsurge", "rest-apis"],
  ["jobsurge", "api-integration"],
  ["jobsurge", "data-processing"],
  ["jobsurge", "authentication"],
  ["jobsurge", "interactive-interfaces"],
];

export const nodeMap = new Map(neuralNodes.map((n) => [n.id, n]));

export function getNeighbors(nodeId: string): Set<string> {
  const s = new Set<string>([nodeId]);
  for (const [a, b] of neuralEdges) {
    if (a === nodeId) s.add(b);
    if (b === nodeId) s.add(a);
  }
  return s;
}

export function getModeNodes(mode: NetworkMode): Set<string> | undefined {
  if (mode === "all") return undefined;
  if (mode === "technologies") {
    return new Set(
      neuralNodes
        .filter((n) => n.category === "backend" || n.category === "frontend" || n.category === "database")
        .map((n) => n.id),
    );
  }
  if (mode === "projects") {
    const s = new Set<string>();
    for (const n of neuralNodes) {
      if (n.category === "projects") {
        s.add(n.id);
        for (const tech of n.relatedTechnologies) s.add(tech);
      }
    }
    return s;
  }
  if (mode === "engineering") {
    return new Set(neuralNodes.filter((n) => n.category === "engineering").map((n) => n.id));
  }
  // experience
  return new Set(neuralNodes.filter((n) => n.inExperience).map((n) => n.id));
}

export function edgeKey(a: string, b: string): string {
  return a < b ? `${a}::${b}` : `${b}::${a}`;
}

export function findShortestPath(
  fromId: string,
  toId: string,
): { path: NeuralNode[]; nodeSet: Set<string>; directedEdges: Map<string, string> } | null {
  if (!fromId || !toId || fromId === toId) return null;
  if (!nodeMap.has(fromId) || !nodeMap.has(toId)) return null;

  const adj = new Map<string, string[]>();
  for (const [a, b] of neuralEdges) {
    if (!adj.has(a)) adj.set(a, []);
    if (!adj.has(b)) adj.set(b, []);
    adj.get(a)!.push(b);
    adj.get(b)!.push(a);
  }

  const prev = new Map<string, string | null>([[fromId, null]]);
  const queue: string[] = [fromId];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur === toId) break;
    for (const next of adj.get(cur) || []) {
      if (!prev.has(next)) {
        prev.set(next, cur);
        queue.push(next);
      }
    }
  }

  if (!prev.has(toId)) return null;
  const ids: string[] = [];
  let cur: string | null = toId;
  while (cur) {
    ids.push(cur);
    cur = prev.get(cur) ?? null;
  }
  ids.reverse();

  const nodeSet = new Set(ids);
  const directedEdges = new Map<string, string>();
  for (let i = 0; i < ids.length - 1; i++) {
    directedEdges.set(edgeKey(ids[i], ids[i + 1]), ids[i]);
  }
  return {
    path: ids.map((id) => nodeMap.get(id)!).filter(Boolean),
    nodeSet,
    directedEdges,
  };
}
