"use client";
import { useRef, useState } from "react";
import type { Beat } from "@/lib/work";

/** Full ad with sound, plus its beats. Click a beat to jump; the list follows playback. */
export function AdPlayer({ video, poster, beats, title, dark = false }: { video: string; poster: string; beats: Beat[]; title: string; dark?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(0);
  const [started, setStarted] = useState(false);
  const jump = (t: number) => { const v = ref.current; if (!v) return; v.currentTime = t + 0.05; v.play().catch(() => {}); };
  return (
    <div className="grid gap-6 lg:grid-cols-[1.75fr_1fr] lg:gap-10">
      <div>
        <video
          ref={ref} src={`/video/${video}.mp4`} poster={poster} controls playsInline preload="none" aria-label={title}
          className="aspect-video w-full rounded-xl bg-black object-cover"
          onPlay={() => setStarted(true)}
          onTimeUpdate={(e) => { let i = 0; beats.forEach((b, n) => { if (e.currentTarget.currentTime >= b.t) i = n; }); setNow(i); }}
        />
      </div>
      <ol className="flex flex-col gap-1.5">
        {beats.map((b, i) => {
          const on = started && i === now;
          return (
            <li key={b.t}>
              <button type="button" onClick={() => jump(b.t)} aria-current={on ? "step" : undefined}
                className={`grid w-full grid-cols-[3rem_1fr] gap-2 rounded-lg px-3 py-2.5 text-left leading-snug transition-colors ${on ? "bg-amber text-ink" : dark ? "hover:bg-white/10" : "hover:bg-stone"}`}>
                <span className="font-bold tabular-nums">{Math.floor(b.t / 60)}:{String(Math.floor(b.t % 60)).padStart(2, "0")}</span>
                <span><strong className="block">{b.name}</strong><span className="text-base">{b.note}</span></span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
