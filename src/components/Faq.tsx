"use client";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";
import { ease, ring } from "@/lib/ui";

export default function Faq() {
  const t = content[useLang().lang].faq;
  return (
    <section className="px-4 py-24 sm:px-6">
      <h2 className="heading-3 mx-auto max-w-[680px] text-center text-3xl sm:text-4xl">{t.title}</h2>
      <div className="mx-auto mt-12 flex max-w-[680px] flex-col gap-2">
        {t.items.map((f) => (
          <details key={f.q} className="group rounded-xl border border-[#313131] bg-[#181818]">
            <summary className={`title-3 flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 ${ring} [&::-webkit-details-marker]:hidden`}>
              {f.q}
              <span aria-hidden className={`transition-transform duration-300 ${ease} group-open:rotate-45`}>+</span>
            </summary>
            <p className="body-3 px-4 pb-4 text-[#9B9B9B]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
