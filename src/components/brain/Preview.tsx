"use client";
import { useState } from "react";

const code: Record<string, string> = {
  "Node.js": "$ node server.js\nServer listening on port 5000",
  "Express.js": 'app.get("/api/tasks", auth, getTasks);\napp.post("/api/tasks", auth, addTask);',
  MongoDB: '{\n  "_id": "64f1…",\n  "title": "Revise DBMS",\n  "priority": "high",\n  "done": false\n}',
  MySQL: "SELECT title, due_date\nFROM tasks\nWHERE user_id = 7;",
  JWT: "eyJhbGciOi…  .  eyJ1c2VySWQi…  .  SflKxwRJ…\nheader        payload         signature",
  bcrypt: 'hash("my-password")\n→ $2b$10$N9qo8uLOickgx2ZMRZoMye…',
  MVC: "Route → Controller → Model → Database\n(the controller never talks to the database directly)",
  "Multi-tenant concepts": "WHERE company_id = :currentCompany\n(every query is scoped to one company)",
  Git: 'git add .\ngit commit -m "Add task filters"',
  GitHub: "branch → pull request → review → merge",
};

export default function Preview({ name }: { name: string }) {
  const [n, setN] = useState(0), [on, setOn] = useState(false), [sent, setSent] = useState(false);
  const box = "rounded-lg border border-[var(--border)] bg-[#080c14] p-3 text-sm";
  let body: React.ReactNode;
  if (name === "HTML & CSS") body = <div style={{ border: "1px solid #7ee8f7", borderRadius: 12, padding: 12, background: "linear-gradient(135deg,#151d31,#10182a)" }}><b>Study card</b><p className="my-1 text-[var(--muted)]">Styled with a few CSS rules.</p><span className="inline-block rounded-full bg-[#36d9d0] px-3 py-1 text-[#080c14]">Button</span></div>;
  else if (name === "JavaScript") body = <button onClick={() => setN(n + 1)} className="rounded-full bg-[#7ee8f7] px-4 py-2 text-[#080c14]">Clicked {n} times</button>;
  else if (name === "React") body = <><button role="switch" aria-checked={on} onClick={() => setOn(!on)} className={`rounded-full px-4 py-2 ${on ? "bg-[#36d9d0] text-[#080c14]" : "border border-[var(--border)]"}`}>{on ? "On" : "Off"}</button><pre className="mt-2 whitespace-pre-wrap text-xs">{"const [on, setOn] = useState(false);"}</pre></>;
  else if (name === "REST APIs") body = <><button onClick={() => setSent(!sent)} className="rounded-full bg-[#36d9d0] px-4 py-2 text-[#080c14]">{sent ? "Reset" : "Send GET /api/tasks"}</button>{sent && <pre className="mt-2 whitespace-pre-wrap text-xs">{'200 OK\n[{ "title": "Revise DBMS", "done": false }]'}</pre>}</>;
  else body = <pre className="whitespace-pre-wrap text-xs">{code[name] ?? ""}</pre>;
  return <div className="mt-4"><p className="mb-2 text-xs uppercase tracking-[.2em] text-[var(--muted)]">Example, not taken from a project</p><div className={box}>{body}</div></div>;
}
