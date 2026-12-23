"use client";
import { useEffect, useRef } from "react";
import { profile } from "../app/data";

const commands = [
  ["Projects", "#work"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
  ["USAA case study", "/case-study"],
  ["Download resume", "/resume.pdf"],
  ["LinkedIn", profile.linkedin],
];

export default function CommandMenu() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!dialog.current?.open) dialog.current?.showModal();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button className="menu-button" onClick={() => dialog.current?.showModal()}>Quick menu</button>
      <dialog ref={dialog} onClick={() => dialog.current?.close()}>
        {commands.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </dialog>
    </>
  );
}
