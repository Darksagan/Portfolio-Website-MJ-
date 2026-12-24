"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export type Chapter = { id: string; name: string; video: string; screens: number; children: React.ReactNode; pos?: string };

const OVERLAP = 0.05; // end of each chapter, where the next shot takes over on a matching frame
const WORDS_OUT = 0.15; // end of each chapter, where its words clear
const INTRO = 0.7; // seconds the first shot plays by itself on load
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);

/** Scroll is the playhead: each chapter scrubs one shot. Each shot opens on the frame the last one closed on, so the film never cuts. */
export function Film({ chapters, dock = true, intro = false }: { chapters: Chapter[]; dock?: boolean; intro?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const arts = useRef<(HTMLElement | null)[]>([]);
  const words = useRef<(HTMLDivElement | null)[]>([]);
  const head = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const el = root.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(max-width: 47.99rem)").matches;
    const at = chapters.map(() => 0);
    const loaded = new Set<number>();
    const load = (i: number) => {
      const v = vids.current[i];
      if (!v || saver || loaded.has(i)) return;
      loaded.add(i);
      v.src = `/film/${chapters[i].video}${phone ? "-m" : ""}.mp4`;
      if (i || !intro) v.poster = `/film/${chapters[i].video}${phone ? "-m" : ""}.jpg`;
      v.load();
      if (still) return;
      // iOS only paints seeked frames after a first play
      v.play().then(() => v.pause()).catch(() => {});
    };
    // Data saver: keep the stills, skip the film
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let raf = 0, visible = false, last = -1, t0 = 0, ready = false, idle = 0, seen = -1;
    let px = 0, py = 0, mx = 0, my = 0;

    const frame = (now: number) => {
      if (!t0 && ready) t0 = now;
      const y = window.scrollY;
      const mid = window.innerHeight;
      let cur = 0;
      const prog = arts.current.map((a, i) => {
        const r = a!.getBoundingClientRect();
        const p = (mid - r.top - (i === 0 ? mid : 0)) / (r.height - (i === 0 ? mid : 0) || 1);
        if (p > 0) cur = i;
        return clamp(p);
      });
      // Words settle in, hold, and clear before the next shot arrives
      words.current.forEach((w, i) => {
        if (!w) return;
        const r = arts.current[i]!.getBoundingClientRect();
        const end = i === chapters.length - 1;
        const enter = i ? clamp(1 - (r.top / mid - 0.01) / 0.16) : 1;
        const leave = end && !dock ? 1 : end ? clamp(1 - (mid - r.bottom) / (mid * 0.45)) : clamp((1 - WORDS_OUT * 0.35 - prog[i]) / (WORDS_OUT * 0.65));
        const o = Math.min(enter, leave);
        w.style.opacity = o.toFixed(3);
        w.style.visibility = o < 0.01 ? "hidden" : "visible";
        if (!still) w.style.transform = `translate3d(0, ${(leave < 1 && !end ? (1 - leave) * -60 : 0).toFixed(1)}px, 0)`;
      });
      if (ready) load(cur);
      if (y > 40 || !intro) load(Math.min(cur + 1, chapters.length - 1));
      let moving = !ready || y !== seen;
      seen = y;

      vids.current.forEach((v, i) => {
        if (!v) return;
        const before = i > 0 ? ease(clamp((prog[i - 1] - (1 - OVERLAP)) / OVERLAP)) : 1;
        const on = i === cur || (i === cur + 1 && before > 0);
        v.style.visibility = on ? "visible" : "hidden";
        if (!on) return;
        v.style.opacity = String(i === cur ? 1 : before);
        v.style.transform = `translate3d(${mx * -14}px, ${my * -9}px, 0) scale(${still ? 1 : 1.03})`;
        if (!v.duration || !Number.isFinite(v.duration)) return;
        const lead = intro && i === 0 ? INTRO : 0;
        const auto = lead && t0 ? lead * (1 - Math.pow(1 - clamp((now - t0) / 2600), 3)) : 0;
        const goal = still ? v.duration * 0.4 : Math.min(v.duration - 0.05, auto + (i < chapters.length - 1 ? clamp(prog[i] / (1 - OVERLAP)) : prog[i]) * (v.duration - lead));
        at[i] += (goal - at[i]) * 0.16;
        if (Math.abs(goal - at[i]) < 0.004) at[i] = goal; else moving = true;
        if (lead && t0 && now - t0 < 2700) moving = true;
        if (!v.seeking && Math.abs(v.currentTime - at[i]) > 0.016) v.currentTime = at[i];
      });
      if (!still) { mx += (px - mx) * 0.06; my += (py - my) * 0.06; if (Math.abs(px - mx) + Math.abs(py - my) > 0.004) moving = true; }
      if (vids.current.some((v, i) => v && loaded.has(i) && (v.seeking || v.readyState < 2) && v.style.visibility === "visible")) moving = true;

      const r = el.getBoundingClientRect();
      if (head.current) head.current.style.left = `${clamp(-r.top / (r.height - mid)) * 100}%`;
      if (cur !== last) { last = cur; setActive(cur); }
      // Rest when nothing changes, so an idle page costs nothing
      idle = moving ? 0 : idle + 1;
      raf = visible && idle < 20 ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { idle = 0; if (visible && !raf) raf = requestAnimationFrame(frame); };
    // Words and the first still come first. The film loads once the page has settled, or on the first scroll.
    const begin = () => { if (!ready) { ready = true; wake(); } };
    let timer = 0;
    const settle = () => { timer = window.setTimeout(begin, phone ? 1200 : 200); };
    if (document.readyState === "complete") settle(); else window.addEventListener("load", settle, { once: true });

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      setShown(e.isIntersecting && e.boundingClientRect.bottom > window.innerHeight * 0.9);
      wake();
    }, { threshold: [0, 0.01, 0.05, 0.1, 0.15, 0.2] });
    io.observe(el);
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!intro) { ready = true; load(0); } near.disconnect(); } }, { rootMargin: "120% 0px" });
    near.observe(el);
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { px = (e.clientX / window.innerWidth) * 2 - 1; py = (e.clientY / window.innerHeight) * 2 - 1; wake(); } };
    const onScroll = () => { if (window.scrollY > 4) begin(); wake(); setShown(el.getBoundingClientRect().bottom > window.innerHeight * 0.98); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.clearTimeout(timer); window.removeEventListener("load", settle); io.disconnect(); near.disconnect(); window.removeEventListener("pointermove", move); window.removeEventListener("scroll", onScroll); };
  }, [chapters, intro, dock]);

  const seek = useCallback((x: number, bar: HTMLElement) => {
    const b = bar.getBoundingClientRect();
    const r = root.current!.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top + clamp((x - b.left) / b.width) * (r.height - window.innerHeight), behavior: "instant" });
  }, []);

  const total = chapters.reduce((n, c) => n + c.screens, 0) - 1;
  return (
    <div ref={root} data-film className="on-dark relative bg-ink text-bone">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden" aria-hidden>
        <picture>
          <source media="(max-width: 47.99rem)" srcSet={`/film/${chapters[0].video}-m.webp`} type="image/webp" />
          <img src={`/film/${chapters[0].video}.webp`} alt="" fetchPriority={intro ? "high" : "low"} loading={intro ? "eager" : "lazy"} decoding="async" className="absolute inset-0 size-full scale-[1.03] object-cover" />
        </picture>
        {chapters.map((c, i) => (
          <video key={c.id} ref={(v) => { vids.current[i] = v; }} muted playsInline preload="none" tabIndex={-1}
            className="absolute inset-0 size-full object-cover will-change-transform" style={{ zIndex: i, visibility: i ? "hidden" : "visible", objectPosition: c.pos }} />
        ))}
        <div className="grain z-20" />
        <div className="absolute inset-0 z-20 bg-linear-to-b from-ink/60 via-transparent via-25% to-ink/55" />
      </div>
      <div className="relative z-10 -mt-[100svh]">
        {chapters.map((c, i) => (
          <article key={c.id} id={c.id} ref={(a) => { arts.current[i] = a; }} style={{ height: `${c.screens * 100}svh` }} className="pointer-events-none relative">
            <div className={`sticky top-0 flex h-svh items-end pb-28 pt-24 md:items-center md:pb-24 ${i ? "-mt-[0svh]" : ""}`}>
              <div ref={(w) => { words.current[i] = w; }} className="wrap pointer-events-auto">{c.children}</div>
            </div>
          </article>
        ))}
      </div>
      {dock && (
        <nav aria-label="Film chapters" className={`fixed inset-x-0 bottom-0 z-40 px-5 pb-5 transition-[opacity,transform] duration-300 lg:px-12 ${shown ? "" : "pointer-events-none invisible translate-y-4 opacity-0"}`}>
          <p className="pb-1.5 font-semibold text-white md:hidden" aria-hidden>{chapters[active].name}</p>
          <ol className="flex max-md:sr-only">
            {chapters.map((c, i) => (
              <li key={c.id} style={{ flexGrow: (c.screens - (i ? 0 : 1)) / total, flexBasis: 0 }} className="min-w-0">
                <a href={`#${c.id}`} aria-current={i === active ? "step" : undefined} className={`block truncate pb-2 text-[0.95rem] font-semibold transition-colors ${i === active ? "text-white" : "text-white/60 hover:text-white"}`}>{c.name}</a>
              </li>
            ))}
          </ol>
          <div
            className="relative h-9 cursor-ew-resize touch-none"
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); seek(e.clientX, e.currentTarget); }}
            onPointerMove={(e) => { if (e.buttons) seek(e.clientX, e.currentTarget); }}
          >
            <div className="absolute inset-x-0 top-1/2 flex h-1.5 -translate-y-1/2 gap-1">
              {chapters.map((c, i) => <span key={c.id} style={{ flexGrow: (c.screens - (i ? 0 : 1)) / total, flexBasis: 0 }} className={`rounded-full transition-colors ${i === active ? "bg-white" : "bg-white/35"}`} />)}
            </div>
            <span ref={head} className="absolute top-0 h-9 w-1.5 -translate-x-1/2 rounded-full bg-amber shadow-[0_0_0_3px_rgb(12_23_28/0.55)]" style={{ left: 0 }} />
          </div>
        </nav>
      )}
    </div>
  );
}
