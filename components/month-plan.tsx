"use client";
import Link from "next/link";
import { useState } from "react";
import { industries } from "@/lib/industries";
import { businesses, goals, type Goal } from "@/lib/social";

const tone: Record<Goal, string> = { reach: "bg-ink text-white", trust: "bg-steel text-ink", sale: "bg-amber text-ink" };
const days = ["Mon", "Wed", "Fri"];

/** Pick a business, see a sample month, open any post. */
export function MonthPlan({ only }: { only?: string }) {
  const [picked, setBiz] = useState(0);
  const biz = only ? businesses.findIndex((x) => x.id === only) : picked;
  const [at, setAt] = useState(0);
  const b = businesses[biz];
  const post = b.plan[at];
  return (
    <div>
      {!only && (
      <div role="group" aria-label="Choose a business" className="flex flex-wrap gap-2">
        {businesses.map((x, i) => <button key={x.id} type="button" aria-pressed={i === biz} onClick={() => { setBiz(i); setAt(0); }} className={`min-h-11 rounded-full px-5 font-semibold transition-colors ${i === biz ? "bg-ink text-white" : "bg-white hover:bg-stone"}`}>{x.name}</button>)}
      </div>
      )}
      <div className={`${only ? "" : "mt-7"} grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-12`}>
        <ol className="grid gap-2">
          {[0, 1, 2, 3].map((w) => (
            <li key={w} className="grid grid-cols-3 gap-2">
              {days.map((d, i) => {
                const n = w * 3 + i, x = b.plan[n];
                return (
                  <button key={d} type="button" aria-pressed={n === at} onClick={() => setAt(n)} className={`flex min-h-28 flex-col justify-between rounded-lg p-3 text-left transition-transform duration-200 ease-punch hover:scale-[1.03] md:min-h-32 md:p-4 ${tone[x.goal]} ${n === at ? "ring-4 ring-rust ring-offset-2 ring-offset-paper" : ""}`}>
                    <span className="flex justify-between gap-2 text-sm font-semibold leading-none"><span>{d}</span><span className="max-sm:hidden">{x.format}</span></span>
                    <span className="text-[0.95rem] font-bold leading-[1.12] tracking-tight md:text-lg md:leading-[1.12]">{x.hook}</span>
                  </button>
                );
              })}
            </li>
          ))}
        </ol>
        <div className="self-start lg:sticky lg:top-28" aria-live="polite">
          <p className="font-semibold">Week {Math.floor(at / 3) + 1}, {["Monday", "Wednesday", "Friday"][at % 3]}. {post.format}.</p>
          <p className="t-1 mt-3 font-bold leading-[0.95] tracking-[-0.04em]">{post.hook}</p>
          <p className="lede mt-5"><strong>{goals[post.goal].name}.</strong> {goals[post.goal].why}</p>
          <ul className="mt-7 grid gap-2.5">
            {(Object.keys(goals) as Goal[]).map((g) => <li key={g} className="flex items-center gap-3 font-semibold"><span className={`size-5 rounded ${tone[g]}`} aria-hidden />{goals[g].name}: {b.plan.filter((x) => x.goal === g).length} posts</li>)}
          </ul>
          <p className="mt-6 leading-snug">A sample plan for an invented {b.name.toLowerCase()} account. Yours starts with your customers&apos; questions.</p>
          {!only && <Link href={`/social-media-management/${industries.find((x) => x.biz === b.id)!.slug}`} className="link mt-3 inline-block">{`See the full ${b.name.toLowerCase()} page`}</Link>}
        </div>
      </div>
    </div>
  );
}
