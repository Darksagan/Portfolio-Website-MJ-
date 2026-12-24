"use client";
import { useEffect, useRef, useState } from "react";
import type { Cue } from "@/lib/work";

type Props = {
  video: string; cues: Cue[]; alt: string; loop?: boolean; onEnded?: () => void; onTime?: (t: number, d: number) => void;
  className?: string; capClass?: string; eager?: boolean;
};

/** A 9:16 ad: silent, plays only while on screen, click to pause. Captions are live text synced to the video. */
export function VerticalAd({ video, cues, alt, loop = true, onEnded, onTime, className = "", capClass = "text-[clamp(1.05rem,9.2cqw,2rem)]", eager }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [cue, setCue] = useState(0);
  const [playing, setPlaying] = useState(false);
  const held = useRef(false);
  const time = useRef(onTime);
  useEffect(() => { time.current = onTime; });

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) held.current = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !held.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.45 });
    io.observe(v);
    // The still only loads when the video is getting close
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.poster = `/video/${video}.jpg`; near.disconnect(); } }, { rootMargin: "700px" });
    near.observe(v);
    return () => { io.disconnect(); near.disconnect(); };
  }, [video]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !playing) return;
    let raf = 0;
    const tick = () => {
      let i = 0;
      cues.forEach((c, n) => { if (v.currentTime >= c.t) i = n; });
      setCue(i);
      time.current?.(v.currentTime, v.duration || 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, cues]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { held.current = false; v.play().catch(() => {}); }
    else { held.current = true; v.pause(); }
  };

  return (
    <div className={`group relative aspect-[9/16] overflow-hidden bg-ink [container-type:inline-size] ${className}`}>
      <video
        ref={ref} src={`/video/${video}.mp4`} muted playsInline loop={loop}
        preload={eager ? "auto" : "none"} aria-label={alt} className="absolute inset-0 size-full object-cover"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={onEnded}
      />
      <p className={`cap pointer-events-none absolute inset-x-[7%] bottom-[13%] text-center ${capClass}`}>
        <span key={cue} className="cap-pop">{cues[cue]?.text}</span>
      </p>
      <button type="button" onClick={toggle} aria-label={playing ? `Pause: ${alt}` : `Play: ${alt}`} className="absolute inset-0 grid place-items-center">
        <span aria-hidden className={`grid size-16 place-items-center rounded-full bg-white text-ink transition duration-200 ${playing ? "scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-90" : "opacity-95"}`}>
          {playing ? (
            <svg viewBox="0 0 24 24" className="size-7" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-7" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
          )}
        </span>
      </button>
    </div>
  );
}
