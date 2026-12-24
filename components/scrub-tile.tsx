"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Ad } from "@/lib/work";

/** A film you play by moving across it. On touch, it plays as you scroll past. */
export function ScrubTile({ ad, className = "", sizes = "50vw", tall = false, small = false }: { ad: Ad; className?: string; sizes?: string; tall?: boolean; small?: boolean }) {
  const box = useRef<HTMLAnchorElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = box.current!, v = vid.current!;
    let goal = 0, cur = 0, raf = 0;
    const tick = () => {
      cur += (goal - cur) * 0.2;
      if (v.duration && !v.seeking) v.currentTime = cur * (v.duration - 0.05);
      if (bar.current) bar.current.style.transform = `scaleX(${cur})`;
      raf = Math.abs(goal - cur) > 0.002 || v.seeking || !v.duration ? requestAnimationFrame(tick) : 0;
    };
    const set = (n: number) => { goal = Math.min(1, Math.max(0, n)); if (!raf) raf = requestAnimationFrame(tick); };
    const load = () => { if (!v.src) { v.src = `/film/${v.dataset.reel}-scrub.mp4`; v.load(); } };
    const show = () => { el.dataset.live = "1"; };
    v.addEventListener("seeked", show, { once: true });
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; load(); const r = el.getBoundingClientRect(); set((e.clientX - r.left) / r.width); };
    el.addEventListener("pointermove", move);
    let off = () => {};
    if (window.matchMedia("(hover: none)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const onScroll = () => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) return; load(); set(1 - (r.top + r.height / 2) / window.innerHeight); };
      window.addEventListener("scroll", onScroll, { passive: true });
      off = () => window.removeEventListener("scroll", onScroll);
    }
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); off(); };
  }, []);
  return (
    <Link ref={box} href={`/work/${ad.slug}`} className={`group relative block overflow-hidden bg-ink text-bone on-dark ${tall ? "aspect-[4/5] md:aspect-auto" : small ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-video"} ${className}`}>
      <Image src={ad.poster} alt="" fill sizes={sizes} className="object-cover" />
      <video ref={vid} data-reel={ad.reel} muted playsInline preload="none" tabIndex={-1} aria-hidden className="absolute inset-0 size-full object-cover opacity-0 group-data-[live]:opacity-100" />
      <span className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/10 via-55% to-transparent" />
      <span className="absolute inset-x-5 bottom-5 block md:inset-x-7 md:bottom-7">
        <strong className={`${small ? "t-3" : "t-2"} block max-w-[16ch] font-bold tracking-[-0.038em] [word-spacing:0.06em]`}>{ad.title}</strong>
        <span className="mt-2 block leading-snug">{ad.brand}, {ad.seconds}-second {ad.seconds < 10 ? "spot" : "film"}</span>
        <span className="mt-4 block h-1 rounded-full bg-white/30"><span ref={bar} className="block h-full origin-left rounded-full bg-amber" style={{ transform: "scaleX(0)" }} /></span>
      </span>
    </Link>
  );
}
