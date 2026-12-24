"use client";
import type { RefObject } from "react";

export function RailButtons({ rail, by = 0.8 }: { rail: RefObject<HTMLDivElement | null>; by?: number }) {
  const go = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * by, behavior: "smooth" });
  return (
    <div className="flex gap-2">
      {([[-1, "Previous", "M15 5l-7 7 7 7"], [1, "Next", "M9 5l7 7-7 7"]] as const).map(([d, label, path]) => (
        <button key={label} type="button" aria-label={label} onClick={() => go(d)} className="btn-line grid size-12 place-items-center rounded-lg transition-transform hover:scale-105">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={path} /></svg>
        </button>
      ))}
    </div>
  );
}
