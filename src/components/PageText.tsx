"use client";
import Link from "next/link";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";
import { btnPrimary } from "@/lib/ui";
import ContactForm from "./ContactForm";

export function ContactView() {
  const t = content[useLang().lang].contact;
  return (
    <section className="px-4 pb-24 pt-24 sm:px-6">
      <div className="mx-auto max-w-[680px]">
        <h1 className="heading-3 text-3xl sm:text-4xl">{t.title}</h1>
        <p className="body-3 mt-2 text-[#9B9B9B]">{t.intro}</p>
        <ContactForm />
      </div>
    </section>
  );
}

export function LegalView({ kind }: { kind: "privacy" | "terms" }) {
  const t = content[useLang().lang].legal;
  return (
    <section className="px-4 pb-24 pt-24 sm:px-6">
      <div className="mx-auto max-w-[680px]">
        <h1 className="heading-3 text-3xl sm:text-4xl">{t[kind]}</h1>
        <p className="body-3 mt-6 text-[#9B9B9B]">{t.body}</p>
      </div>
    </section>
  );
}

export function NotFoundView() {
  const t = content[useLang().lang].notFound;
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="heading-1 text-6xl text-[#313131]">404</p>
      <h1 className="heading-5 mt-4 text-2xl">{t.title}</h1>
      <p className="body-3 mt-2 max-w-[680px] text-[#9B9B9B]">{t.text}</p>
      <Link href="/" className={`${btnPrimary} mt-8`}>{t.back}</Link>
    </section>
  );
}
