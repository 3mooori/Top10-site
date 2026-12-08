"use client";
import Link from "next/link";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";
import { btnPrimary } from "@/lib/ui";

export default function FinalCta() {
  const t = content[useLang().lang].final;
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
        <h2 className="heading-3 text-3xl sm:text-4xl">{t.title}</h2>
        <Link href="/top-10" className={`${btnPrimary} mt-8`}>{t.cta}</Link>
        <p className="caption-2 mt-4 text-[#9B9B9B]">{t.risk}</p>
      </div>
    </section>
  );
}
