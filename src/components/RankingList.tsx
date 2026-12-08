
"use client";

import { useLang } from "@/lib/lang";
import ProductGrid from "@/components/ProductGrid";

export default function RankingList() {
  const lang = useLang().lang;

  const title =
    lang === "nl" ? "Top 10 bestsellers" : "Top 10 Best Sellers";

  const intro =
    lang === "nl"
      ? "Ontdek populaire producten uit verschillende categorieën."
      : "Discover popular products across multiple categories.";

  return (
    <section
      id="top10"
      className="relative overflow-hidden px-4 pb-24 pt-24 sm:px-6"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-[700px] text-center">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            {lang === "nl" ? "Onze selectie" : "Our selection"}
          </span>

          <h1 className="heading-3 mt-6 text-3xl sm:text-5xl">
            {title}
          </h1>

          <p className="body-3 mt-4 text-[#9B9B9B]">
            {intro}
          </p>
        </div>

        <div className="relative mt-14">
          <ProductGrid mode="order" />
        </div>
      </div>
    </section>
  );
}
