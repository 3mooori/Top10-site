"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";
import { ease } from "@/lib/ui";

// Each word fades from muted (30%) to full as it crosses the trigger line, once.
function Word({ w }: { w: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        setOn(true);
        io.disconnect();
      }
    }, { rootMargin: "0px 0px -40% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref} className={`inline-block transition-opacity duration-500 ${ease} ${on ? "opacity-100" : "opacity-30"}`}>
      {w}
    </span>
  );
}

export default function TaglineReveal() {
  const { lang } = useLang();
  return (
    <section aria-label="Tagline" className="px-4 py-24 sm:px-6">
      <p key={lang} className="heading-2 mx-auto max-w-[680px] text-center text-3xl sm:text-4xl md:text-5xl">
        {content[lang].tagline.map((line) => (
          <span key={line} className="block">
            {line.split(" ").map((w, i) => (
              <span key={i}>
                <Word w={w} />{" "}
              </span>
            ))}
          </span>
        ))}
      </p>
    </section>
  );
}
