"use client";
import { useState } from "react";
import { businesses } from "@/lib/social";
import { filmHooks } from "@/lib/work";

/** City chapter: rewrite the opening line over the running film. */
export function HookPicker() {
  const [i, setI] = useState(0);
  const h = filmHooks[i];
  return (
    <div>
      <p key={h.name} className="cap cap-pop max-w-[15ch] text-[clamp(1.8rem,3.5vw,3.7rem)]" aria-live="polite"><span>{h.line}</span></p>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose an opening">
        {filmHooks.map((x, n) => (
          <button key={x.name} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-11 rounded-full px-4 font-semibold backdrop-blur-sm transition-colors ${n === i ? "bg-amber text-ink" : "bg-ink/55 text-white hover:bg-ink/85"}`}>{x.name}</button>
        ))}
      </div>
      <p className="mt-4 max-w-[30rem] leading-snug md:min-h-[3em]">{h.why}</p>
    </div>
  );
}

/** House chapter: the replies are the front door. */
export function Replies() {
  const [i, setI] = useState(0);
  const b = businesses[i];
  return (
    <div className="w-full max-w-[34rem] md:justify-self-end">
      <div className="grid gap-3 rounded-2xl bg-paper p-5 text-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.75)] md:p-7" aria-live="polite">
        {b.replies.map((r) => (
          <div key={r.ask} className="grid gap-2">
            <p className="mr-10 justify-self-start rounded-2xl rounded-bl-sm bg-stone px-4 py-2.5 leading-snug"><span className="sr-only">{r.from}: </span>{r.ask}</p>
            <p className="ml-10 justify-self-end rounded-2xl rounded-br-sm bg-ink px-4 py-2.5 leading-snug text-white"><span className="sr-only">Our reply: </span>{r.reply}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a business">
        {businesses.map((x, n) => <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-11 rounded-full px-4 font-semibold backdrop-blur-sm transition-colors ${n === i ? "bg-amber text-ink" : "bg-ink/55 text-white hover:bg-ink/85"}`}>{x.name}</button>)}
      </div>
    </div>
  );
}
