export const skillCategories = [
  "Frontend",
  "Backend & APIs",
  "Database",
  "Security",
  "AI & Integration",
  "Tools & Practices",
] as const;

export type SkillCategory = (typeof skillCategories)[number];

export type Maturity = "Role / Work" | "Projects" | "Working Knowledge";

export type ProjectKey = "ALL" | "Erpica" | "Narba" | "Planora" | "JobSurge";

export const projectFilters: { key: ProjectKey; label: string }[] = [
  { key: "ALL", label: "All Work" },
  { key: "Erpica", label: "Erpica ERP" },
  { key: "Narba", label: "Narba Internship" },
  { key: "Planora", label: "Planora" },
  { key: "JobSurge", label: "JobSurge" },
];

export type SkillNode = {
  id: string;
  label: string;
  cat: SkillCategory;
  x: number;
  y: number;
  maturity: Maturity;
  projects: Exclude<ProjectKey, "ALL">[];
  desc: string;
  proof: string;
  snippet?: string;
};

export const skillNodes: SkillNode[] = [
  // Frontend
  {
    id: "react-ui",
    label: "React & Router",
    cat: "Frontend",
    x: 120,
    y: 165,
    maturity: "Projects",
    projects: ["Planora", "Erpica"],
    desc: "Component-based UI architecture, React Router navigation, hooks and Axios API integration.",
    proof: "Planora: 12 React pages wired cleanly to 25 REST endpoints with Axios and structured client routing.",
    snippet: "api.get('/api/tasks', { withCredentials: true })",
  },
  {
    id: "tailwind-css",
    label: "Tailwind / ES6+",
    cat: "Frontend",
    x: 115,
    y: 300,
    maturity: "Projects",
    projects: ["Planora", "JobSurge"],
    desc: "JavaScript (ES6+), HTML5, CSS3, Tailwind CSS and responsive UI engineering.",
    proof: "Used across Planora's responsive dashboard and JobSurge's multi-filter job feed & light/dark themes.",
  },
  {
    id: "react-native",
    label: "React Native",
    cat: "Frontend",
    x: 165,
    y: 440,
    maturity: "Working Knowledge",
    projects: [],
    desc: "Mobile component and navigation fundamentals noted honestly as working knowledge.",
    proof: "Listed on resume as working knowledge — extending existing React.js mental models to mobile screens.",
  },

  // Backend & APIs
  {
    id: "rest-mvc",
    label: "REST & MVC Contracts",
    cat: "Backend & APIs",
    x: 340,
    y: 155,
    maturity: "Role / Work",
    projects: ["Narba", "Planora", "JobSurge"],
    desc: "Node.js, Express.js, layered MVC separation, CRUD flows and frontend-backend API contracts.",
    proof: "Narba: defined invoicing, customer, product & billing API contracts with frontend and product teams.",
    snippet: "router.post('/invoices', auth, requirePerm('invoice:create'), createInvoice)",
  },
  {
    id: "gst-workflows",
    label: "Domain Rules & Workflows",
    cat: "Backend & APIs",
    x: 335,
    y: 295,
    maturity: "Role / Work",
    projects: ["Narba", "Erpica"],
    desc: "Translating complex business rules into deterministic backend workflows and validations.",
    proof: "Narba: CGST/SGST/IGST splits & HSN/SAC mapping. Erpica: attendance punches, breaks, regularization & policy dates.",
  },
  {
    id: "concurrency",
    label: "Promise.allSettled()",
    cat: "Backend & APIs",
    x: 335,
    y: 430,
    maturity: "Projects",
    projects: ["JobSurge"],
    desc: "Provider Registry pattern executing parallel fetches with fault isolation per source.",
    proof: "JobSurge: aggregates 10 sources concurrently — one timeout never blocks the rest of the feed.",
    snippet: "const results = await Promise.allSettled(providers.map(p => p.fetch()))",
  },

  // Database
  {
    id: "mongoose-atlas",
    label: "Mongoose & Atlas",
    cat: "Database",
    x: 525,
    y: 175,
    maturity: "Role / Work",
    projects: ["Narba", "Planora"],
    desc: "MongoDB document modeling, Mongoose ODM schemas, indexing and Atlas deployment.",
    proof: "Planora: 6 MongoDB models deployed on Atlas; Narba: multi-tenant SaaS collections and query structure.",
  },
  {
    id: "schema-dedup",
    label: "Schema & 3-Tier Dedup",
    cat: "Database",
    x: 525,
    y: 320,
    maturity: "Role / Work",
    projects: ["Erpica", "JobSurge"],
    desc: "Normalization, validation, versioning, indexing and deterministic deduplication pipelines.",
    proof: "Erpica: 24 HRMS schema specs. JobSurge: URL, company+title key and content-hash deduplication.",
    snippet: "const key = `${norm(company)}::${norm(title)}` // tier-2 dedup",
  },
  {
    id: "mysql",
    label: "MySQL",
    cat: "Database",
    x: 500,
    y: 460,
    maturity: "Working Knowledge",
    projects: [],
    desc: "Relational database design, SQL queries and normalization from CS foundations.",
    proof: "Learned during B.Tech CSE (CGPA 8.10) alongside early web development work.",
  },

  // Security
  {
    id: "rbac",
    label: "RBAC Middleware",
    cat: "Security",
    x: 710,
    y: 155,
    maturity: "Role / Work",
    projects: ["Narba"],
    desc: "Shared permission-check middleware enforcing role-based access across modules.",
    proof: "Narba: 3 roles (Owner, Admin, Member) with granular permissions across 5 core modules, mirrored in UI.",
    snippet: "if (!rolePerms[req.user.role]?.has(action)) return res.sendStatus(403)",
  },
  {
    id: "jwt-security",
    label: "JWT / bcrypt / Helmet",
    cat: "Security",
    x: 715,
    y: 295,
    maturity: "Projects",
    projects: ["Planora", "JobSurge"],
    desc: "HTTP-only cookie sessions, salted bcrypt hashes, Helmet.js CSP, rate limiting & NoSQL sanitization.",
    proof: "Planora: JWT in httpOnly cookies + Helmet + rate limiting + NoSQL sanitization. JobSurge: Google OAuth2 + Helmet.",
  },

  // AI & Integration
  {
    id: "gemini",
    label: "Gemini API + Cost Logs",
    cat: "AI & Integration",
    x: 715,
    y: 435,
    maturity: "Projects",
    projects: ["Planora"],
    desc: "AI mentor, study plans and progress analysis with usage logging and rate limiting.",
    proof: "Planora: tracks AI usage logs and enforces rate limits to keep Gemini API costs predictable.",
  },
  {
    id: "claude",
    label: "Claude API + Fallback",
    cat: "AI & Integration",
    x: 875,
    y: 245,
    maturity: "Projects",
    projects: ["JobSurge"],
    desc: "Prompt-driven resume tailoring and Word (.docx) export with deterministic fallback.",
    proof: "JobSurge: generates tailored summaries & cover letters via Claude, falling back cleanly when no key is set.",
  },

  // Tools & Practices
  {
    id: "tools-deploy",
    label: "Git / Postman / Deploy",
    cat: "Tools & Practices",
    x: 870,
    y: 385,
    maturity: "Role / Work",
    projects: ["Narba", "Planora", "JobSurge", "Erpica"],
    desc: "Git, GitHub, Postman, VS Code, Render, Vercel, testing, debugging, docs & Agile/SDLC.",
    proof: "Planora live on Atlas + Render + Vercel; JobSurge covered by Jest/Supertest suites; Narba documented APIs.",
  },
];

export const skillEdges: [string, string][] = [
  ["react-ui", "tailwind-css"],
  ["react-ui", "rest-mvc"],
  ["react-ui", "react-native"],
  ["tailwind-css", "claude"],
  ["rest-mvc", "mongoose-atlas"],
  ["rest-mvc", "rbac"],
  ["rest-mvc", "gst-workflows"],
  ["gst-workflows", "schema-dedup"],
  ["gst-workflows", "rbac"],
  ["concurrency", "schema-dedup"],
  ["concurrency", "claude"],
  ["mongoose-atlas", "schema-dedup"],
  ["schema-dedup", "mysql"],
  ["rbac", "jwt-security"],
  ["jwt-security", "gemini"],
  ["gemini", "rest-mvc"],
  ["claude", "tools-deploy"],
  ["mongoose-atlas", "tools-deploy"],
  ["jwt-security", "tools-deploy"],
];

// Compact 6-row Swiss index straight from the verified resume PDF
export const resumeSkillIndex: { category: SkillCategory; items: string; focusId: string }[] = [
  {
    category: "Frontend",
    items: "React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, React Router, Axios, Responsive UI, Component-Based Architecture, React Native (working knowledge)",
    focusId: "react-ui",
  },
  {
    category: "Backend & APIs",
    items: "Node.js, Express.js, RESTful API Design & Integration, MVC Architecture, CRUD Operations, Middleware",
    focusId: "rest-mvc",
  },
  {
    category: "Database",
    items: "MongoDB, MongoDB Atlas, MySQL, Mongoose (ODM), Schema Design",
    focusId: "mongoose-atlas",
  },
  {
    category: "Security",
    items: "JWT, bcrypt, httpOnly Cookies, RBAC, Helmet.js, Rate Limiting",
    focusId: "rbac",
  },
  {
    category: "AI & Integration",
    items: "Google Gemini API, Anthropic Claude API, AI-Based Application Development",
    focusId: "claude",
  },
  {
    category: "Tools & Practices",
    items: "Git, GitHub, Postman, VS Code, Render, Vercel, Testing & Debugging, Technical Documentation, Agile/SDLC",
    focusId: "tools-deploy",
  },
];
