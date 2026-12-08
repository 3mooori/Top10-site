"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { useLang } from "@/lib/lang";
import { content } from "@/lib/content";
import { site } from "@/lib/site";
import { ease, ring } from "@/lib/ui";
import LangToggle from "./LangToggle";

export default function Header() {
  const { lang } = useLang();
  const t = content[lang].nav;
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "/", label: t.home },
    { href: "/top-10", label: t.top10 },
    { href: "/contact", label: t.contact },
  ];
  const line = `absolute left-1/2 top-1/2 -ml-3 h-0.5 w-6 rounded-full bg-white transition-transform duration-500 ${ease}`;

  return (
    <>
      <header className="fixed left-1/2 top-4 z-50 flex w-max -translate-x-1/2 items-center gap-6 rounded-2xl border border-[#313131] bg-[#181818]/70 px-4 py-2 backdrop-blur-md">
        <Link href="/" className={`title-3 rounded-lg ${ring}`}>
          {site.brand}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-4 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={path === l.href ? "page" : undefined}
              className={`body-5 rounded-lg px-2 py-1 transition-colors duration-300 ${ease} ${ring} ${
                path === l.href ? "bg-[#313131] text-white" : "text-[#9B9B9B] hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
  href="/cart"
  aria-label={lang === "nl" ? `Winkelwagen, ${itemCount} producten` : `Shopping cart, ${itemCount} items`}
  className={`relative rounded-lg px-2 py-2 text-sm font-semibold text-white transition-colors hover:text-cyan-300 ${ring}`}
>
  {lang === "nl" ? "Winkelwagen" : "Cart"}

  <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-400 px-1 text-xs font-bold text-black">
    {itemCount}
  </span>
</Link>

<LangToggle />
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? t.close : t.menu}
          onClick={() => setOpen(!open)}
          className={`relative h-10 w-10 rounded-lg md:hidden ${ring}`}
        >
          <span className={`${line} ${open ? "rotate-45" : "-translate-y-2"}`} />
          <span className={`${line} ${open ? "scale-x-0" : ""}`} />
          <span className={`${line} ${open ? "-rotate-45" : "translate-y-2"}`} />
        </button>
      </header>

      <div
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-center gap-6 bg-[#000000]/90 px-6 backdrop-blur-xl transition-opacity duration-500 ${ease} md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={path === l.href ? "page" : undefined}
            style={{ transitionDelay: open ? `${Math.min(i * 60, 400)}ms` : "0ms" }}
            className={`heading-4 rounded-lg transition-[transform,opacity] duration-500 ${ease} motion-reduce:translate-y-0 ${ring} ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            } ${path === l.href ? "text-white" : "text-[#9B9B9B]"}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}
