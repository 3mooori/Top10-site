"use client";
import { useEffect, useState, type FormEvent } from "react";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";
import { btnPrimary, ring } from "@/lib/ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const field = `body-3 w-full rounded-lg border border-[#313131] bg-[#181818] px-3 py-2 text-white ${ring}`;

export default function ContactForm() {
  const { lang } = useLang();
  const t = content[lang].contact;
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("product");
    if (p) setMessage(`${content[lang].list.order}: #${p}\n`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const msg = message.trim();
    const errs: Record<string, string> = {};
    if (name.length < 2) errs.name = t.errName;
    if (!EMAIL_RE.test(email)) errs.email = t.errEmail;
    if (msg.length < 10) errs.message = t.errMessage;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: msg, website: String(f.get("website") ?? "") }),
      });
      if (r.ok) {
        form.reset();
        setMessage("");
      }
      setStatus(r.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  const err = (k: string) =>
    errors[k] && <p id={`${k}-err`} role="alert" className="caption-2 mt-1 text-[#FF8A80]">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-4">
      {/* Honeypot: hidden from people, filled by bots */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div>
        <label htmlFor="name" className="body-5 mb-1 block">{t.name}</label>
        <input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="name-err" className={field} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="email" className="body-5 mb-1 block">{t.email}</label>
        <input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby="email-err" className={field} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="message" className="body-5 mb-1 block">{t.message}</label>
        <textarea id="message" name="message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={!!errors.message} aria-describedby="message-err" className={field} />
        {err("message")}
      </div>
      <button type="submit" disabled={status === "sending"} className={`${btnPrimary} self-start`}>
        {status === "sending" ? t.sending : t.send}
      </button>
      <p aria-live="polite" className="body-5 text-[#9B9B9B]">
        {status === "ok" && t.ok}
        {status === "error" && t.errServer}
      </p>
    </form>
  );
}
