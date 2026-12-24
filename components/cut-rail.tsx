"use client";
import { useRef } from "react";
import Link from "next/link";
import { cuts } from "@/lib/work";
import { VerticalAd } from "./vertical-ad";
import { RailButtons } from "./rail-buttons";

export function CutRail() {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="rail" ref={rail} tabIndex={0} role="region" aria-label="Vertical ads, scrollable">
        {cuts.map((c) => (
          <figure key={c.id} className="w-[min(66vw,17rem)]">
            <VerticalAd video={c.id} cues={c.cues} alt={c.alt} className="rounded-2xl" />
            <figcaption className="mt-3 leading-snug">
              <span className="block font-bold">{c.hook}</span>
              {c.ad ? <Link href={`/work/${c.ad}`} className="underline underline-offset-4">{c.brand} breakdown</Link> : <span>{c.brand}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="wrap mt-7"><RailButtons rail={rail} /></div>
    </>
  );
}
