"use client";
import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Name<input name="name" required maxLength={100} /></label>
      <label>Email<input name="email" type="email" required maxLength={200} /></label>
      <label>Message<textarea name="message" rows={5} required maxLength={3000} /></label>
      <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="button" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status">
        {status === "sent" && "Message sent. Thank you!"}
        {status === "error" && "Message not sent. Please email me directly."}
      </p>
    </form>
  );
}
