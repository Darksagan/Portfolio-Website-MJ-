"use client";
import Image from "next/image";
import { useRef } from "react";
import type { carousels } from "@/lib/work";
import { RailButtons } from "./rail-buttons";

export function CarouselPost({ post }: { post: (typeof carousels)[number] }) {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <article className="min-w-0">
      <div ref={rail} tabIndex={0} role="region" aria-label={`${post.brand} carousel, ${post.slides.length} slides`} className="flex snap-x snap-mandatory overflow-x-auto rounded-xl bg-ink [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {post.slides.map((s, i) => (
          <div key={i} className={`relative aspect-[4/5] w-full flex-none snap-start overflow-hidden [container-type:inline-size] ${s.tone === "coat" ? "bg-amber text-ink" : s.tone === "ox" ? "bg-steel text-ink" : "text-white"}`}>
            {s.img && (<>
              <Image src={s.img} alt="" fill sizes="(min-width:1024px) 60vw, 180vw" className="object-cover" style={{ objectPosition: s.pos }} />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 via-45% to-transparent to-70%" />
            </>)}
            <div className={`absolute inset-x-[7%] ${s.img ? "bottom-[7%]" : "top-[9%]"}`}>
              <p className={`font-display font-bold leading-[0.94] ${i === 0 || !s.img ? "text-[13.5cqw] tracking-[-0.045em]" : "text-[10.5cqw] tracking-[-0.04em]"}`}>{s.head}</p>
              {s.sub && <p className="mt-[3cqw] text-[5.2cqw] font-semibold leading-tight">{s.sub}</p>}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div><h3 className="t-3">{post.job}</h3><p className="mt-1.5 leading-snug"><strong>{post.brand}.</strong> {post.why}</p></div>
        <RailButtons rail={rail} by={1} />
      </div>
    </article>
  );
}
