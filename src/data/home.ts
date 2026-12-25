import { assetPath } from "@/lib/basePath";

export type CareerChapter = {
  id: string;
  num: string;
  period: string;
  label: string;
  title: string;
  org: string;
  kind: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
  link?: { label: string; href: string };
  note?: string;
};

export const careerChapters: CareerChapter[] = [
  {
    id: "foundation",
    num: "01",
    period: "2019 — 2023",
    label: "Foundation",
    title: "B.Tech in Computer Science",
    org: "Chaudhary Charan Singh University",
    kind: "Education · CGPA 8.10",
    summary:
      "Built core foundations in programming, databases and web engineering alongside early HTML/CSS, JavaScript, PHP and MySQL projects.",
    highlights: [
      "B.Tech in Computer Science — CGPA 8.10 (2019–2023).",
      "Senior Secondary (12th, CBSE) — MVM Senior Secondary School (2017–2018).",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "MySQL"],
  },
  {
    id: "exploration",
    num: "02",
    period: "Post-2023",
    label: "Exploration",
    title: "UPSC Preparation Period",
    org: "Independent Study",
    kind: "Discipline & Systems Thinking",
    summary:
      "A focused period of civil services preparation that strengthened discipline, consistency, analytical reading and structured writing.",
    highlights: [
      "Practiced breaking broad, interconnected topics into clear structured frameworks.",
      "Transitioned deliberately back into software engineering through hands-on backend building.",
    ],
    tech: ["Analytical Thinking", "Structured Writing", "Self-Directed Learning"],
  },
  {
    id: "narba",
    num: "03",
    period: "04 Aug 2025 — 14 Aug 2026",
    label: "Backend Internship",
    title: "Software Engineer Intern (Backend)",
    org: "Narba Consulting Pvt. Ltd.",
    kind: "1-Year Internship · Multi-Tenant SaaS",
    summary:
      "Engineered backend services for a GST-compliant invoicing & billing SaaS platform for Indian businesses using Node.js, Express.js, MongoDB and MVC.",
    highlights: [
      "Developed REST APIs for invoicing, customer, product and billing workflows; defined API contracts with frontend and product teams.",
      "Designed and implemented RBAC with 3 user roles (Owner, Admin, Member) and granular permissions across 5 core modules.",
      "Built shared permission-check middleware and GST invoicing logic (CGST/SGST/IGST splits, HSN/SAC mapping).",
      "Supported testing and debugging with senior developers and documented code and processes.",
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "MVC", "REST APIs", "RBAC"],
  },
  {
    id: "independent",
    num: "04",
    period: "2026",
    label: "Product Building",
    title: "Full-Stack & AI Integrations",
    org: "Planora & JobSurge",
    kind: "Independent Engineering",
    summary:
      "Shipped full-stack applications combining React, Express, MongoDB, JWT security, multi-source aggregation and Google Gemini / Anthropic Claude APIs.",
    highlights: [
      "Planora: 12 React pages, 25 REST endpoints, 6 MongoDB models, Gemini AI mentor with usage logging & rate limiting; deployed on Atlas, Render & Vercel.",
      "JobSurge: 10-source Provider Registry using Promise.allSettled(), 3-tier deduplication, weighted scoring and Claude API .docx generation with fallback logic.",
    ],
    tech: ["React.js", "Node.js", "MongoDB Atlas", "Gemini API", "Claude API", "Vercel"],
    link: { label: "Explore Projects", href: "#projects" },
  },
  {
    id: "present",
    num: "05",
    period: "07 Dec 2026 — Present",
    label: "Present",
    title: "Software Developer",
    org: "Temflo Systems Private Limited",
    kind: "Current Role · Erpica ERP",
    current: true,
    summary:
      "Contributing to the development of Erpica ERP — an enterprise resource planning platform starting with its HRMS module (currently under development).",
    highlights: [
      "Developing HRMS workflows for attendance and leave, including multiple punch sessions, breaks, regularization, leave balances and approvals.",
      "Working on configurable HR policy logic with employee-level and department-level assignments and effective dates.",
      "Contributing to workforce scheduling features covering shifts, rotations, rosters and holiday configurations.",
    ],
    tech: ["Erpica ERP", "HRMS Module", "Attendance & Leave", "Policy Logic", "Scheduling"],
    link: { label: "Open Erpica Case Study", href: "/erpica" },
  },
];

export const resumeData = {
  name: "Kuldeep Rajput",
  title: "Software Developer | Node.js, React.js, MongoDB & AI Integrations",
  phone: "+91 7017186491",
  email: "work.kuldeeprajput08@gmail.com",
  location: "India",
  pdfPath: assetPath("/Kuldeep_Rajput_Resume.pdf?v=2"),
  github: "https://github.com/Kuldeeprajput08",
  linkedin: "https://www.linkedin.com/in/kuldeep-rajput08/",
  summary:
    "Software Developer at Temflo Systems, contributing to the development of Erpica ERP with a current focus on its HRMS module. Previously completed a 1-year backend internship, building REST APIs, role-based access control and GST invoicing logic for a multi-tenant SaaS with Node.js, Express.js and MongoDB. Builds full-stack applications with React.js, including JWT authentication and Google Gemini and Anthropic Claude API integrations.",
  skills: {
    Frontend:
      "React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, React Router, Axios, Responsive UI, Component-Based Architecture, React Native (working knowledge)",
    "Backend & APIs":
      "Node.js, Express.js, RESTful API Design & Integration, MVC Architecture, CRUD Operations, Middleware",
    Database: "MongoDB, MongoDB Atlas, MySQL, Mongoose (ODM), Schema Design",
    Security: "JWT, bcrypt, httpOnly Cookies, RBAC, Helmet.js, Rate Limiting",
    "AI & Integration":
      "Google Gemini API, Anthropic Claude API, AI-Based Application Development",
    "Tools & Practices":
      "Git, GitHub, Postman, VS Code, Render, Vercel, Testing & Debugging, Technical Documentation, Agile/SDLC",
  },
  experience: [
    {
      role: "Software Developer",
      company: "Temflo Systems Private Limited",
      period: "07-12-2026 – Present",
      subtitle: "Erpica ERP: enterprise resource planning platform (HRMS module under development)",
      points: [
        "Contributing to the development of Erpica, an ERP platform intended to centralize organizational operations, starting with HRMS.",
        "Developing HRMS workflows for attendance and leave, including multiple punch sessions, breaks, regularization, leave balances and approvals.",
        "Working on configurable HR policy logic with employee-level and department-level assignments and effective dates.",
        "Contributing to workforce scheduling features covering shifts, rotations, rosters and holiday configurations.",
      ],
    },
    {
      role: "Software Engineer Intern (Backend)",
      company: "Narba Consulting Pvt. Ltd.",
      period: "04-08-2025 – 14-08-2026",
      subtitle: "GST-compliant invoicing & billing SaaS platform for Indian businesses",
      points: [
        "Engineered backend services (Node.js, Express.js, MongoDB, MVC) for a multi-tenant GST invoicing SaaS, developing REST APIs for invoicing, customer, product and billing workflows and defining API contracts with frontend and product teams.",
        "Designed and implemented RBAC with 3 user roles (Owner, Admin, Member) and granular permissions across 5 core modules, later reflected in the frontend UI.",
        "Built shared permission-check middleware and GST invoicing logic (CGST/SGST/IGST splits, HSN/SAC mapping); supported testing and debugging with senior developers and documented code and processes.",
      ],
    },
  ],
  projects: [
    {
      name: "Planora – AI Study Planner (2026)",
      stack: "React.js, Node.js, Express.js, MongoDB, JWT, Google Gemini API",
      points: [
        "Built a full-stack AI study planner (12 React pages, 25 REST endpoints, 6 MongoDB models) with JWT authentication (bcrypt, httpOnly cookies), Helmet, rate limiting and NoSQL sanitization.",
        "Integrated the Google Gemini API for an AI mentor, personalized study plans and progress analysis, with usage logging and rate limiting to control API costs.",
        "Shipped task tracking, a Pomodoro timer, calendar view and 25-badge achievement system; deployed on MongoDB Atlas, Render and Vercel.",
      ],
    },
    {
      name: "JobSurge – Real-Time Job Intelligence & Career Dashboard (2026)",
      stack: "JavaScript (ES6+), HTML5, CSS3, Node.js, Express.js, REST APIs, Anthropic Claude API",
      points: [
        "Built a job aggregator for 10 sources using a Provider Registry pattern, running scrapers concurrently with Promise.allSettled() for fault isolation.",
        "Designed a 3-tier deduplication pipeline (URL, company+title key, content hash) and a validation layer that standardizes job data.",
        "Used the Anthropic Claude API to generate resumes and cover letters as Word documents, with deterministic fallback logic.",
        "Built a weighted match-scoring engine with skill-gap visualizations and an application pipeline tracker.",
      ],
    },
  ],
  education: [
    "B.Tech in Computer Science — Chaudhary Charan Singh University | CGPA: 8.10 (2019 – 2023)",
    "Senior Secondary (12th, CBSE) — MVM Senior Secondary School (2017 – 2018)",
  ],
};
