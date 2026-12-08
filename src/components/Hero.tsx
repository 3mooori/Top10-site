"use client";
import Link from "next/link";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";
import { btnPrimary, ease } from "@/lib/ui";

export default function Hero() {
  const t = content[useLang().lang].hero;
  return (
    <section className="px-4 pb-24 pt-24 sm:px-6">
      <div className="mx-auto flex max-w-[1040px] flex-col items-center">
        <h1 className="heading-1 max-w-[680px] bg-gradient-to-r from-[#FFFFFF] to-[#9B9B9B] bg-clip-text text-center text-4xl text-transparent sm:text-5xl md:text-6xl">
          {t.lines.map((line, i) => (
            <span key={line}>
              {line}{" "}
              {i < t.lines.length - 1 && <br className="hidden sm:block" />}
            </span>
          ))}
        </h1>
        <p className="body-3 mt-6 max-w-[680px] text-center text-[#9B9B9B]">{t.sub}</p>
        <Link href="/top-10" className={`${btnPrimary} mt-8`}>{t.cta}</Link>
        <p className="caption-2 mt-4 text-[#9B9B9B]">{t.proof}</p>

        {/* Outer rounded-2xl (16px) with 8px padding: inner rows are 16 minus 8 = rounded-lg */}
        <div className="mt-16 w-full max-w-[680px] rounded-2xl border border-[#313131] bg-[#181818] p-2">
          <p className="caption-4 px-3 py-2 text-[#9B9B9B]">{t.label}</p>
          <ol className="flex flex-col gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <li key={n} className={`flex items-center gap-4 rounded-lg bg-[#1F1F1F] px-3 py-3 transition-colors duration-300 ${ease} hover:bg-[#272727]`}>
                <span className="title-2 w-6">{n}</span>
                <span className="body-3 flex-1 text-[#9B9B9B]">{t.product}</span>
                <span className="caption-2 text-[#9B9B9B]">{t.price}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
