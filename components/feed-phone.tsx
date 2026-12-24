"use client";
import { useState } from "react";
import { cuts } from "@/lib/work";
import { VerticalAd } from "./vertical-ad";

const reel = ["coat-rain", "coat-water", "luma-callout", "camina", "glow"].map((id) => cuts.find((c) => c.id === id)!);

/** A small feed you can flick through. Moves on by itself until you take over. */
export function FeedPhone({ className = "" }: { className?: string }) {
  const [i, setI] = useState(0);
  const [taken, setTaken] = useState(false);
  const go = (d: number) => { setTaken(true); setI((n) => (n + d + reel.length) % reel.length); };
  const c = reel[i];
  return (
    <div className={className}>
      <div className="rounded-[2.2rem] bg-black p-2 shadow-[0_40px_90px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/25">
        <VerticalAd key={c.id} video={c.id} cues={c.cues} alt={c.alt} eager loop={taken} onEnded={() => { if (!taken) setI((n) => (n + 1) % reel.length); }} className="rounded-[1.75rem]" />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="font-semibold leading-tight">{c.brand}</p>
        <div className="flex gap-1.5">
          {([[-1, "Previous video", "M6 15l6-6 6 6"], [1, "Next video", "M6 9l6 6 6-6"]] as const).map(([d, label, path]) => (
            <button key={label} type="button" aria-label={label} onClick={() => go(d)} className="grid size-11 place-items-center rounded-full bg-ink/60 text-white backdrop-blur-sm transition-colors hover:bg-amber hover:text-ink">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={path} /></svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
