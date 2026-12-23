"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { skills } from "../app/data";

type Msg = { from: "bot" | "user"; text: string };
type Step = "chat" | "name" | "email" | "message" | "sending";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("chat");
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi! Ask about skills or experience, or send Bala a message." }]);
  const lead = useRef({ name: "", email: "" });
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [msgs, open]);

  const add = (from: Msg["from"], text: string) => setMsgs((m) => [...m, { from, text }]);

  async function handle(text: string) {
    if (!text.trim() || step === "sending") return;
    add("user", text);
    setInput("");

    if (step === "name") {
      lead.current.name = text.trim();
      setStep("email");
      return add("bot", "Thanks! What is your email?");
    }
    if (step === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim())) return add("bot", "That email looks wrong. Please type it again.");
      lead.current.email = text.trim();
      setStep("message");
      return add("bot", "What would you like to tell Bala?");
    }
    if (step === "message") {
      setStep("sending");
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...lead.current, message: text }),
        });
        if (!res.ok) throw new Error();
        add("bot", "Sent! Thank you.");
      } catch {
        add("bot", "Not sent. Please use the Email me button.");
      }
      return setStep("chat");
    }

    const q = text.toLowerCase();
    if (/message|contact|hire|mail/.test(q)) {
      setStep("name");
      add("bot", "Sure. What is your name?");
    } else if (q.includes("skill")) {
      add("bot", `Frontend: ${skills.Frontend.join(", ")}.`);
    } else if (/experience|year|project|work/.test(q)) {
      add("bot", "5+ years across insurance, banking, digital media and publishing.");
    } else {
      add("bot", "Try “skills”, “experience” or “message”.");
    }
  }

  const submit = (e: FormEvent) => { e.preventDefault(); handle(input); };

  return (
    <div className="chat">
      {open && (
        <div className="chat-box" role="dialog" aria-label="Chat">
          <div className="chat-log" aria-live="polite">
            {msgs.map((m, i) => <p key={i} className={m.from}>{m.text}</p>)}
            <div ref={end} />
          </div>
          {step === "chat" && (
            <div className="chips">
              {["Skills", "Experience", "Send a message"].map((c) => <button key={c} onClick={() => handle(c)}>{c}</button>)}
            </div>
          )}
          <form onSubmit={submit}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type here" aria-label="Chat message" maxLength={1000} />
            <button disabled={step === "sending"}>Send</button>
          </form>
        </div>
      )}
      <button className="chat-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close chat" : "💬 Chat"}</button>
    </div>
  );
}
