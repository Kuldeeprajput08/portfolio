"use client";
import { useEffect, useState } from "react";

const week = [
  { d: "Mon", tag: "DBMS" },
  { d: "Tue", tag: "REST" },
  { d: "Wed", tag: "Node" },
  { d: "Thu", tag: "React" },
  { d: "Fri", tag: "DSA" },
  { d: "Sat", tag: "Rev" },
  { d: "Sun", tag: "Rest" },
];

export function PlannerDemo() {
  const [tasks, setTasks] = useState([
    { t: "Revise DBMS indexing", p: "High", done: false },
    { t: "Practice two REST API problems", p: "Medium", done: true },
    { t: "Review JWT cookie flow", p: "Low", done: false },
  ]);
  const [text, setText] = useState("");
  const [pri, setPri] = useState("High");
  const [left, setLeft] = useState(1500);
  const [running, setRunning] = useState(false);
  const [day, setDay] = useState(2);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  const add = () => {
    if (!text.trim()) return;
    setTasks((prev) => [...prev, { t: text.trim(), p: pri, done: false }]);
    setText("");
  };

  const doneCount = tasks.filter((x) => x.done).length;
  const pct = Math.round((doneCount / Math.max(1, tasks.length)) * 100);
  const tip =
    doneCount === tasks.length
      ? "All planned tasks complete — great moment for a brief recap."
      : tasks.some((t) => !t.done && t.p === "High")
        ? `Run one 25-minute Pomodoro on "${tasks.find((t) => !t.done && t.p === "High")?.t}".`
        : "Complete one remaining medium or low priority task next.";

  return (
    <div className="mt-8 border border-[#d8d6ce] bg-[#faf9f5] p-6 text-[#151515] sm:p-8">
      <div className="mono mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#d8d6ce] pb-4 text-[10px] uppercase tracking-[0.2em]">
        <span className="text-[#315bff]">Interactive Study Planner Demo · Sample data</span>
        <span className="text-[#6e6d68]">
          Completion {pct}% ({doneCount}/{tasks.length})
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div role="progressbar" aria-label="Tasks completed" aria-valuenow={doneCount} aria-valuemax={tasks.length} className="mb-5 h-1.5 w-full bg-[#e6e3db]">
            <div className="h-full bg-[#315bff] transition-all duration-300" style={{ width: `${pct}%` }} />
          </div>

          <ul className="divide-y divide-[#d8d6ce]">
            {tasks.map((task, idx) => (
              <li key={idx} className="flex items-center justify-between gap-4 py-3">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() =>
                      setTasks((prev) => prev.map((x, j) => (j === idx ? { ...x, done: !x.done } : x)))
                    }
                    className="accent-[#315bff]"
                  />
                  <span className={`text-sm ${task.done ? "text-[#6e6d68] line-through" : "text-[#151515]"}`}>
                    {task.t}
                  </span>
                </label>
                <span className="mono text-[10px] uppercase tracking-[0.14em] text-[#315bff]">
                  {task.p}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            <input
              aria-label="New study task"
              placeholder="Add a study task…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
              className="min-w-0 flex-1 border border-[#d8d6ce] bg-white px-3.5 py-2.5 text-sm text-[#151515] outline-none placeholder:text-[#777777] focus:border-[#315bff]"
            />
            <select
              aria-label="Task priority"
              value={pri}
              onChange={(e) => setPri(e.target.value)}
              className="mono border border-[#d8d6ce] bg-white px-3 py-2.5 text-xs uppercase text-[#151515] outline-none focus:border-[#315bff]"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <button
              type="button"
              onClick={add}
              className="mono bg-[#151515] px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#315bff]"
            >
              Add
            </button>
          </div>
        </div>

        <div className="space-y-5 border-t border-[#d8d6ce] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex items-center justify-between gap-4 border border-[#d8d6ce] bg-[#f3f1ea] p-4">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.18em] text-[#6e6d68]">Pomodoro</p>
              <p className="display tabular-nums text-3xl text-[#151515]">
                {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="mono bg-[#315bff] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-white"
              >
                {running && left ? "Pause" : "Start"}
              </button>
              <button
                type="button"
                onClick={() => { setRunning(false); setLeft(1500); }}
                className="mono border border-[#d8d6ce] bg-white px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#292929]"
              >
                Reset
              </button>
            </div>
          </div>

          <div>
            <p className="mono mb-2 text-[10px] uppercase tracking-[0.18em] text-[#6e6d68]">
              Calendar Preview
            </p>
            <div className="grid grid-cols-7 gap-1">
              {week.map((w, idx) => (
                <button
                  key={w.d}
                  type="button"
                  onClick={() => setDay(idx)}
                  className={`border py-2 text-center transition-colors ${
                    idx === day
                      ? "border-[#315bff] bg-[#315bff] text-white"
                      : "border-[#d8d6ce] bg-white text-[#292929]"
                  }`}
                >
                  <div className="mono text-[9px] uppercase">{w.d}</div>
                  <div className="mt-0.5 text-[10px]">{w.tag}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="border-l-2 border-[#315bff] bg-[#f3f1ea] p-3.5">
            <p className="mono text-[9px] uppercase tracking-[0.2em] text-[#315bff]">
              AI Mentor Preview (Sample Output)
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#292929]">{tip}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const sampleJobs = [
  { title: "Backend Developer", company: "Sample Co.", skills: ["Node.js", "Express", "MongoDB", "Docker"] },
  { title: "Full-Stack Developer", company: "Example Labs", skills: ["React", "Node.js", "TypeScript"] },
  { title: "React Developer", company: "Demo Studio", skills: ["React", "JavaScript", "HTML & CSS"] },
] as const;

const mySkills = ["Node.js", "Express", "MongoDB", "React", "JavaScript", "HTML & CSS"];

export function JobDemo() {
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [stages, setStages] = useState<string[]>(["Shortlisted", "Review", "Saved"]);

  const found = sampleJobs
    .map((j, i) => ({ ...j, i }))
    .filter(
      (j) =>
        j.title.toLowerCase().includes(query.toLowerCase()) ||
        j.skills.some((s) => s.toLowerCase().includes(query.toLowerCase())),
    );

  const active = sampleJobs[sel];
  const matched = active.skills.filter((s) => mySkills.includes(s));
  const gaps = active.skills.filter((s) => !mySkills.includes(s));

  return (
    <div className="mt-8 border border-white/15 bg-[#101522] p-6 text-[#f4f5f7] sm:p-8">
      <div className="mono mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-4 text-[10px] uppercase tracking-[0.18em]">
        <span className="text-[#6f91ff]">Interactive Job Intelligence Demo · Mock jobs</span>
        <span className="text-[#c8f169]">Redirects to destination · Does not auto-apply</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <input
            aria-label="Search sample jobs"
            placeholder="Search role or skill (e.g. React, Node)…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border border-white/15 bg-[#151d30] px-3.5 py-2.5 text-sm text-[#f4f5f7] outline-none placeholder:text-[#9a9eaa] focus:border-[#315bff]"
          />
          <div className="mt-4 space-y-2">
            {found.length ? (
              found.map((j) => (
                <button
                  key={j.title}
                  type="button"
                  onClick={() => setSel(j.i)}
                  className={`flex w-full items-center justify-between border p-3.5 text-left transition-colors ${
                    j.i === sel
                      ? "border-[#315bff] bg-[#315bff]/15"
                      : "border-white/10 bg-[#151d30]/70 hover:border-white/30"
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium text-[#f4f5f7]">{j.title}</p>
                    <p className="mono text-[10px] uppercase tracking-[0.14em] text-[#9a9eaa]">
                      {j.company}
                    </p>
                  </div>
                  <span className="mono text-[10px] uppercase tracking-[0.14em] text-[#6f91ff]">
                    {stages[j.i]}
                  </span>
                </button>
              ))
            ) : (
              <p className="py-4 text-sm text-[#9a9eaa]">No sample job matches.</p>
            )}
          </div>
        </div>

        <div className="border-t border-white/12 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="display text-2xl">{active.title}</h4>
            <span className="mono text-xs text-[#c8f169]">
              {matched.length} / {active.skills.length} matched
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {matched.map((s) => (
              <span key={s} className="mono border border-[#315bff]/60 bg-[#315bff]/15 px-2.5 py-1 text-[10px] text-[#a9beff]">
                ✓ {s}
              </span>
            ))}
            {gaps.map((s) => (
              <span key={s} className="mono border border-white/15 px-2.5 py-1 text-[10px] text-[#9a9eaa]">
                Gap: {s}
              </span>
            ))}
          </div>

          <div className="mt-5 space-y-3 border-t border-white/12 pt-4 text-sm text-[#c8ccd6]">
            <p>
              <span className="mono mr-2 text-[10px] uppercase tracking-[0.16em] text-[#6f91ff]">
                Resume Suggestion /
              </span>
              Lead with work using {matched.slice(0, 2).join(" and ")}.
            </p>
            <p>
              <span className="mono mr-2 text-[10px] uppercase tracking-[0.16em] text-[#6f91ff]">
                Cover Letter Preview /
              </span>
              &ldquo;I&apos;m applying for the {active.title} role. I build backend and full-stack applications with {matched.join(", ")}.&rdquo;
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/12 pt-4">
            <span className="mono mr-2 text-[10px] uppercase tracking-[0.16em] text-[#9a9eaa]">
              Pipeline:
            </span>
            {["Review", "Saved", "Shortlisted"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStages((prev) => prev.map((v, idx) => (idx === sel ? st : v)))}
                className={`mono border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] ${
                  stages[sel] === st
                    ? "border-[#c8f169] text-[#c8f169]"
                    : "border-white/15 text-[#9a9eaa]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
