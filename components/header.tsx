"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);
  const open = openOn === path;
  useEffect(() => {
    // Clear over film, solid over reading pages
    const check = () => {
      const overFilm = [...document.querySelectorAll("[data-film]")].some((f) => { const r = f.getBoundingClientRect(); return r.top <= 0 && r.bottom >= window.innerHeight - 2; });
      setSolid(window.scrollY > 60 && !overFilm);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <div className={`on-dark fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${solid || open ? "bg-ink" : ""}`}>
      <header className="wrap flex h-18 items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2.5 leading-none" aria-label="LTP Media Agency, home">
          <span className="text-[1.7rem] font-extrabold tracking-[-0.06em]">LTP</span>
          <span className="font-semibold max-sm:hidden">Media Agency</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}
              className="font-semibold decoration-amber decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline">{n.label}</Link>
          ))}
          <Link href="/free-social-media-audit" className="btn btn-amber min-h-11 px-5 py-2">Get my free audit</Link>
        </nav>
        <div className="flex gap-1.5 lg:hidden">
          <Link href="/free-social-media-audit" className="btn btn-amber min-h-11 px-4 py-2">Free audit</Link>
          <button type="button" className="btn btn-line min-h-11 px-4 py-2" aria-expanded={open} aria-controls="menu" onClick={() => setOpenOn(open ? null : path)}>{open ? "Close" : "Menu"}</button>
        </div>
      </header>
      {open && (
        <nav id="menu" aria-label="Mobile" className="wrap h-[calc(100dvh-4.5rem)] pt-8 lg:hidden">
          <ul className="grid gap-5">
            {[...nav, { href: "/contact", label: "Contact" }].map((n) => <li key={n.href}><Link href={n.href} onClick={() => setOpenOn(null)} className="text-5xl font-bold leading-none tracking-[-0.05em]">{n.label}</Link></li>)}
          </ul>
        </nav>
      )}
    </div>
  );
}
