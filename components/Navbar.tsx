"use client";
import { useEffect, useState } from "react";

const links = ["work", "skills", "contact"];

export default function Navbar() {
  const [light, setLight] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    try { setLight(localStorage.getItem("theme") === "light"); } catch {}
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      const current = links.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight / 2);
      setActive(current.at(-1) ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  const toggle = () => {
    try { localStorage.setItem("theme", light ? "dark" : "light"); } catch {}
    setLight(!light);
  };

  return (
    <nav>
      <b className="brand">
  <img src="/profile.jpg" alt="" width={32} height={32} />
  Bala.
</b>
      <div>
        {links.map((id) => (
          <a key={id} href={`#${id}`} className={active === id ? "current" : ""}>{id[0].toUpperCase() + id.slice(1)}</a>
        ))}
        <button onClick={toggle} aria-label="Toggle light theme" aria-pressed={light}>{light ? "🌙" : "☀️"}</button>
      </div>
      <span className="progress" style={{ width: `${progress}%` }} />
    </nav>
  );
}
