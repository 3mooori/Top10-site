"use client";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";

export default function Proof() {
  const t = content[useLang().lang].proof;
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-[1040px]">
        <h2 className="heading-3 mx-auto max-w-[680px] text-center text-3xl sm:text-4xl">{t.title}</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {t.items.map((p, i) => (
            <figure key={i} className="rounded-2xl border border-[#313131] bg-[#181818] p-6">
              <blockquote className="body-3">{p.quote}</blockquote>
              <figcaption className="caption-2 mt-4 text-[#9B9B9B]">{p.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
