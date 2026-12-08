"use client";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";
import { ease, ring } from "@/lib/ui";

export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label={content[lang].nav.lang} className="flex gap-1 rounded-xl border border-[#313131] p-1">
      {(["nl", "en"] as const).map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={lang === c}
          onClick={() => setLang(c)}
          className={`button-sm rounded-lg px-2 py-1 transition-colors duration-300 ${ease} ${ring} ${
            lang === c ? "bg-[#313131] text-white" : "text-[#9B9B9B] hover:bg-[#272727] hover:text-white"
          }`}
        >
          {c.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
