"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";
import { site } from "@/lib/site";
import { ring } from "@/lib/ui";

export default function Footer() {
  const t = content[useLang().lang].footer;
  const [year, setYear] = useState("");
  useEffect(() => setYear(String(new Date().getFullYear())), []);

  return (
    <footer className="border-t border-[#313131] px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-[1040px] flex-col justify-between gap-4 sm:flex-row">
        <p className="caption-2 text-[#9B9B9B]">
          © {year} {site.brand}. {t.rights}
        </p>
        <nav aria-label="Legal" className="caption-2 flex gap-4 text-[#9B9B9B]">
          <Link href="/privacy" className={`rounded-lg hover:text-white ${ring}`}>{t.privacy}</Link>
          <Link href="/terms" className={`rounded-lg hover:text-white ${ring}`}>{t.terms}</Link>
        </nav>
      </div>
    </footer>
  );
}