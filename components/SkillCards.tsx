"use client";
import { useState } from "react";
import { skills } from "../app/data";

const accents = ["#6366f1", "#ec4899", "#14b8a6", "#f59e0b", "#38bdf8"];

export default function SkillCards() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const groups = Object.entries(skills)
    .map(([group, items], i) => ({ group, color: accents[i], items: items.filter((s) => s.toLowerCase().includes(q)) }))
    .filter((g) => g.items.length > 0);

  return (
    <section id="skills">
      <h2>Skills</h2>
      <input className="search" type="search" placeholder="Search a skill, e.g. React" aria-label="Search skills" value={query} onChange={(e) => setQuery(e.target.value)} />
      {groups.length === 0 && <p>No skill matches “{query}”.</p>}
      <div className="grid">
        {groups.map((g) => (
          <div className="card" key={g.group} style={{ borderTopColor: g.color }}>
            <h3>{g.group}</h3>
            <ul className="tags">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
