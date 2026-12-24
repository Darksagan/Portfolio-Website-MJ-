"use client";
import { useState } from "react";
import { industries, type Finding } from "@/lib/industries";

/** What comes back from the free audit, shown on an invented restaurant. */
export function AuditSample({ found = industries[0].audit, label = "restaurant" }: { found?: Finding[]; label?: string }) {
  const [at, setAt] = useState(0);
  return (
    <div className="overflow-hidden rounded-2xl bg-white text-ink">
      <p className="border-b-2 border-stone px-5 py-4 font-semibold leading-snug md:px-7">Sample audit for {/^[aeiou]/.test(label) ? "an" : "a"} {label} we invented. Open each one.</p>
      <ul>
        {found.map((f, i) => (
          <li key={f.what} className="border-b-2 border-stone last:border-0">
            <button type="button" aria-expanded={i === at} onClick={() => setAt(i)} className={`grid w-full grid-cols-[1fr_auto] items-start gap-4 px-5 py-4 text-left transition-colors md:grid-cols-[7rem_1fr_auto] md:px-7 ${i === at ? "bg-paper" : "hover:bg-paper"}`}>
              <span className="font-semibold leading-snug max-md:col-span-2">{f.where}</span>
              <span className="text-xl font-bold leading-[1.15] tracking-tight">{f.what}</span>
              {f.first && <span className="rounded-full bg-amber px-3 py-1 text-sm font-bold leading-none">Fix first</span>}
            </button>
            {i === at && (
              <dl className="grid gap-2 bg-paper px-5 pb-5 leading-snug md:pl-[10.75rem] md:pr-7">
                <div><dt className="inline font-bold">What it costs you: </dt><dd className="inline">{f.cost}</dd></div>
                <div><dt className="inline font-bold">How to fix it: </dt><dd className="inline">{f.fix}</dd></div>
              </dl>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
