"use client";
import { useEffect, useRef, useState } from "react";
import { jobs } from "../app/data";
import ProjectCard from "./ProjectCard";

const colors = [
  "linear-gradient(135deg,#4f46e5,#7c3aed)",
  "linear-gradient(135deg,#be185d,#e11d48)",
  "linear-gradient(135deg,#0f766e,#0369a1)",
  "linear-gradient(135deg,#c2410c,#b45309)",
];

export default function ProjectCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + jobs.length) % jobs.length;
    const card = el.children[next] as HTMLElement;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => goTo(active + 1), 5000);
    return () => clearTimeout(id);
  }, [active, paused]);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const width = (el.children[0] as HTMLElement).offsetWidth;
    setActive(Math.round(el.scrollLeft / width));
  };

  return (
    <section id="work" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onTouchStart={() => setPaused(true)}>
      <h2>Projects I’ve worked on</h2>
      <div className="track" ref={track} onScroll={onScroll} tabIndex={0} aria-label="Projects">
        {jobs.map((job, i) => <ProjectCard key={job.company} job={job} color={colors[i]} />)}
      </div>
      <div className="controls">
        <button onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "▶" : "⏸"}</button>
        <button onClick={() => goTo(active - 1)} aria-label="Previous project">‹</button>
        {jobs.map((job, i) => (
          <button key={job.company} className={i === active ? "dot on" : "dot"} onClick={() => goTo(i)} aria-label={`Show ${job.client}`} />
        ))}
        <button onClick={() => goTo(active + 1)} aria-label="Next project">›</button>
      </div>
    </section>
  );
}
