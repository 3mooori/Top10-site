"use client";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";

export default function HowItWorks() {
  const t = content[useLang().lang].how;
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-[1040px]">
        <h2 className="heading-3 mx-auto max-w-[680px] text-center text-3xl sm:text-4xl">{t.title}</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {t.steps.map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-[#313131] bg-[#181818] p-6">
              <span className="caption-1 text-[#9B9B9B]">{i + 1}</span>
              <h3 className="title-2 mt-2">{s.t}</h3>
              <p className="body-3 mt-2 text-[#9B9B9B]">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
