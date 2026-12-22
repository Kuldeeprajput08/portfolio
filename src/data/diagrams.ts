export type DiagramStep = {
  id: string;
  label: string;
  role: string;
  detail: string;
  output: string;
};

export type DiagramDef = {
  id: string;
  title: string;
  label: string;
  subtitle: string;
  steps: DiagramStep[];
};

export const diagrams: DiagramDef[] = [
  {
    id: "rest-mvc",
    title: "REST API & MVC Lifecycle",
    label: "Implemented in Planora",
    subtitle: "Layered request lifecycle separating transport, security middleware, controllers and data models.",
    steps: [
      { id: "user", label: "User", role: "Client", detail: "Interacts with a React page triggering an HTTP request.", output: "UI event" },
      { id: "fe", label: "Frontend", role: "Caller", detail: "Sends method, endpoint, query/body payload and credentials cookie.", output: "HTTPS request" },
      { id: "api", label: "API Router", role: "Dispatch", detail: "Matches HTTP verb and route path to the right middleware chain.", output: "Route match" },
      { id: "mw", label: "Auth Middleware", role: "Guard", detail: "Verifies HTTP-only JWT cookie, rate limits and sanitizes input.", output: "Authenticated context" },
      { id: "ctrl", label: "Controller", role: "Adapter", detail: "Coordinates parameters and shapes responses across 10 controllers.", output: "Domain call" },
      { id: "logic", label: "Business Logic", role: "Rules", detail: "Applies validation, scoring, progress calculation or AI calls.", output: "Domain result" },
      { id: "db", label: "Database", role: "Store", detail: "Executes indexed MongoDB queries via Mongoose models.", output: "Persisted record" },
      { id: "res", label: "Response", role: "Contract", detail: "Returns predictable JSON payload and status code to the UI.", output: "200 / 201 / 4xx" },
    ],
  },
  {
    id: "auth",
    title: "Authentication Flow",
    label: "Implemented in Planora",
    subtitle: "Password hashing and HTTP-only cookie sessions keeping tokens away from client JavaScript.",
    steps: [
      { id: "cred", label: "Credentials", role: "Input", detail: "User submits email and password over HTTPS.", output: "Login payload" },
      { id: "val", label: "Validation", role: "Guard", detail: "Checks format, required fields and sanitizes keys.", output: "Clean payload" },
      { id: "bcrypt", label: "bcrypt Verify", role: "Verify", detail: "Compares plaintext input with salted password hash in storage.", output: "Match boolean" },
      { id: "jwt", label: "Signed JWT", role: "Issue", detail: "Sets signed token in an HTTP-only, SameSite cookie.", output: "Session cookie" },
      { id: "access", label: "Protected Route", role: "Access", detail: "Middleware checks signature and ownership before returning data.", output: "Authorized JSON" },
    ],
  },
  {
    id: "jobsurge",
    title: "Job Aggregation Pipeline",
    label: "Implemented in JobSurge",
    subtitle: "Parallel ingestion across 11 providers into a capped, deduplicated store with optional AI tailoring.",
    steps: [
      { id: "src", label: "11 Providers", role: "Sources", detail: "APIs, RSS feeds, HTML scrapers and 27+ government portals via Promise.allSettled().", output: "Raw listings" },
      { id: "fresh", label: "Freshness Gate", role: "Filter", detail: "Drops stale listings older than 30 days at scrape time.", output: "Recent jobs" },
      { id: "dedup", label: "3-Tier Dedup", role: "Normalize", detail: "URL, strict hash and normalized company+title hash prevent duplicates.", output: "Unique records" },
      { id: "score", label: "Match Engine", role: "Rank", detail: "Scores listings (0–100) deterministically against user skills and profile.", output: "Ranked Smart Feed" },
      { id: "tailor", label: "Claude Tailoring", role: "Optional AI", detail: "Rewrites summary/bullets against the JD with keyword fallback if no key is set.", output: "ATS .docx export" },
    ],
  },
  {
    id: "erpica-flow",
    title: "Enterprise Attendance",
    label: "Illustrative workflow (Erpica)",
    subtitle: "Conceptual multi-company HRMS pattern designed in Erpica specifications — not claimed fully built.",
    steps: [
      { id: "cfg", label: "Company Setup", role: "Scope", detail: "Each company defines org structure, sites, shifts and time zones.", output: "Company boundary" },
      { id: "emp", label: "Employee Tree", role: "Org", detail: "Maps departments, designations, locations and reporting managers.", output: "Scoped profile" },
      { id: "pol", label: "Policy Rules", role: "Config", detail: "Scope-based rules resolve at company, site, dept or employee level.", output: "Effective policy" },
      { id: "evt", label: "Attendance / Leave", role: "Process", detail: "Records punch events, leave requests and daily status entries.", output: "Workflow event" },
      { id: "rev", label: "HR Review", role: "Governance", detail: "Exceptions, corrections and approval chains route cleanly to reviewers.", output: "Auditable record" },
      { id: "pay", label: "Payroll Inputs", role: "Handoff", detail: "Supplies clean attendance summaries — does not replace a payroll engine.", output: "Verified summary" },
    ],
  },
  {
    id: "offline",
    title: "Offline Attendance Sync",
    label: "Illustrative workflow (Conceptual)",
    subtitle: "Resilience design for unreliable field connectivity — conceptual exploration, not claimed built.",
    steps: [
      { id: "cap", label: "Event Capture", role: "Device", detail: "Captures punch intent, timestamp, mode and location metadata offline.", output: "Event draft" },
      { id: "q", label: "Local Queue", role: "Buffer", detail: "Stores unsent events with idempotency keys to avoid silent loss.", output: "Queued item" },
      { id: "sync", label: "Synchronization", role: "Transport", detail: "Replays queued items chronologically once connectivity returns.", output: "Sync batch" },
      { id: "ver", label: "Verification", role: "Server", detail: "Checks shift windows, clock drift, policy rules and duplicate keys.", output: "Valid / flagged" },
      { id: "rec", label: "Record / Exception", role: "Outcome", detail: "Commits verified punches or routes anomalies to HR review.", output: "Final status" },
    ],
  },
];
