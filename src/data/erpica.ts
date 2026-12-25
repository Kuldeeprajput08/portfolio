export const erpicaWorkflow = [
  {
    id: "company",
    label: "Company Configuration",
    state: "Designed",
    detail: "Each company defines its own structure, sites, holidays, shifts and time zones.",
  },
  {
    id: "structure",
    label: "Employee Structure",
    state: "Developing",
    detail: "Employees map to departments, designations, locations and reporting hierarchies.",
  },
  {
    id: "policy",
    label: "Policy Configuration",
    state: "Designed",
    detail: "Scope-based rules resolve across company, site, department, designation and employee.",
  },
  {
    id: "attendance",
    label: "Attendance & Leave",
    state: "Implemented (Views Seen)",
    detail: "Punch-in screen, month calendar, team view, status codes, settings and leave ledger design.",
  },
  {
    id: "review",
    label: "HR Review",
    state: "Designed",
    detail: "Exceptions, correction requests and multi-level approval chains route to reviewers.",
  },
  {
    id: "payroll",
    label: "Reports & Payroll Inputs",
    state: "Planned",
    detail: "Attendance and leave summaries are handed off cleanly — not a full payroll engine.",
  },
] as const;

export const roles = {
  Employee: {
    note: "Punch in, month calendar, daily status, leave and sign-in. Cropped screenshots with test data.",
    shots: [
      { id: "my-attendance", file: "my-attendance.webp", label: "My Attendance & Punch View" },
      { id: "daily-status", file: "daily-status.webp", label: "Daily Status & Calendar" },
      { id: "my-leave", file: "my-leave.webp", label: "My Leave" },
      { id: "login", file: "login.jpg", label: "Login Screen" },
    ],
  },
  Manager: {
    note: "Team view for a selected date. Approval screens were not captured.",
    shots: [{ id: "team", file: "team.webp", label: "Team Attendance View" }],
  },
  "HR / Admin": {
    note: "Attendance dashboard, leave types, policies, status codes, settings and request forms.",
    shots: [
      { id: "attendance-admin", file: "attendance-admin.webp", label: "Attendance Dashboard & Late Trend" },
      { id: "leave-types", file: "leave-types.webp", label: "Leave Types & Country Templates" },
      { id: "leave-policies", file: "leave-policies.webp", label: "Leave Policies" },
      { id: "status", file: "status.webp", label: "Status Codes" },
      { id: "settings", file: "settings.webp", label: "Attendance Settings" },
      { id: "requests", file: "requests.webp", label: "Request Forms" },
    ],
  },
} as const;

export const flows = {
  Attendance: [
    ["Company setup", "Each company defines its structure, sites and time zone."],
    ["Policy", "Rules decide how and where an employee may punch."],
    ["Punch", "The employee records in and out events."],
    ["Calculation", "Status and worked hours are derived from punches and shift rules."],
    ["HR review", "Exceptions and corrections route to designated approvers."],
    ["Payroll inputs", "Summaries are handed off; Erpica attendance is not a payroll engine."],
  ],
  Leave: [
    ["Request", "The employee applies for a leave type and date range."],
    ["Eligibility", "Policy rules and available ledger balance are checked."],
    ["Approval", "The configured approval hierarchy decides."],
    ["Ledger entry", "An append-only entry updates the balance without overwriting history."],
    ["Calendar", "Approved leave reflects on team and personal calendars."],
  ],
  "Daily Status": [
    ["Selection", "Office, WFH, on-site, client visit, travel or training."],
    ["Validation", "Company policy and approval requirements are evaluated."],
    ["Calendar", "The plan appears for manager and team visibility."],
    ["Boundary", "Informs attendance coordination but never fabricates a punch."],
  ],
} as const;

export const policyScopes = [
  { scope: "Company", example: "Default grace period: 15 min · Weekly off: Sun", overrides: "Baseline fallback for all employees" },
  { scope: "Location / Site", example: "Field site timezone: IST · Geo-fence required", overrides: "Overrides company baseline for that site" },
  { scope: "Department", example: "Operations shift rotation: 3 shifts", overrides: "Overrides site/company shift rules" },
  { scope: "Designation", example: "Client visit auto-notification enabled", overrides: "Adds role-specific workflow hooks" },
  { scope: "Employee", example: "Temporary WFH exception approved", overrides: "Highest priority override with expiry" },
] as const;

export const status = {
  "Implemented / Screens Seen": [
    "Punch in and month calendar (Employee)",
    "Team view for a chosen date (Manager)",
    "Configurable status codes (HR / Admin)",
    "Holidays, site time zones and attendance settings",
    "Correction, work on off day and field duty forms",
  ],
  "Designed & Specified by Me": [
    "24 database schema specifications: relationships, validation, indexing, versioning and constraints",
    "Scope-based policy management across company, site, department, designation and employee",
    "Leave workflows: approvals, balances, accrual, carry-forward, expiry, encashment and settlement",
    "Daily Status workflows and append-only leave ledger with idempotency and reversals",
    "Data ownership boundaries between Leave, Attendance, Daily Status and Payroll",
  ],
  "Planned / Not Claimed Built": [
    "Which designed specifications are currently running in production",
    "Offline sync and event verification implementation",
    "Production tenant isolation guarantees",
    "A complete payroll calculation engine",
    "Request forms labeled “Coming later” in the UI",
  ],
};

export const contribution = [
  "Contributed to the architecture and development planning of the platform: leave management, attendance, daily status, workforce planning and HR administration.",
  "Designed and documented 24 database schema specifications covering relationships, validation rules, indexing, versioning and business constraints.",
  "Designed scope-based policy management for employee, department, designation, location, employment type and employee-group settings.",
  "Defined leave workflows: applications, approval hierarchies, balances, accruals, carry-forward, expiry, encashment, reconciliation and exit settlement.",
  "Designed Daily Status workflows for Office, Work From Home, Client Visit, On Site, Travel and Training, including approval, modification, cancellation and calendar integration.",
  "Set module-level data ownership and integration rules to keep Leave, Attendance, Daily Status and Payroll consistent.",
  "Designed an append-only leave ledger with idempotency, reversal handling and reconciliation.",
  "Defined the bulk-processing, audit-history, notification, reporting and approval-workflow architecture.",
];
