"use client";
import { useState } from "react";

const fields = [
  { id: "impressions", label: "Impressions", start: 50000 },
  { id: "plays3", label: "3-second plays", start: 9500 },
  { id: "plays15", label: "15-second plays", start: 3100 },
  { id: "clicks", label: "Link clicks", start: 520 },
  { id: "sales", label: "Sales or leads", start: 6 },
] as const;
type Id = (typeof fields)[number]["id"];
const pct = (n: number) => (Number.isFinite(n) ? `${(n * 100).toFixed(n < 0.1 ? 1 : 0)}%` : "0%");

/** Working targets, not industry benchmarks. */
const target = { hook: 0.25, hold: 0.3, click: 0.01, buy: 0.02 };
const advice = {
  hook: ["Fix the opening", "People aren't stopping. Keep the ad as it is and swap the first two seconds: a face, a pain, or the finished result. Test three before you touch anything else."],
  hold: ["Fix the middle", "The hook works and then they leave, which usually means the ad opened one promise and explained another. Pay the hook off by second five, then add a cut."],
  click: ["Fix the ask", "They're watching and not clicking. Say what happens next in plain words, show it on screen, and give a reason to do it today."],
  buy: ["Fix the page", "The ad did its job. The page isn't finishing it. Repeat the hook as the page headline and put price, delivery and proof before the first scroll."],
  none: ["Make more of this", "Nothing is obviously broken. Recut the winner with three new openings before it tires, and move budget slowly."],
} as const;

export function HookCalculator() {
  const [v, setV] = useState<Record<Id, number>>(() => Object.fromEntries(fields.map((f) => [f.id, f.start])) as Record<Id, number>);
  const r = { hook: v.plays3 / v.impressions || 0, hold: v.plays15 / v.plays3 || 0, click: v.clicks / v.impressions || 0, buy: v.sales / v.clicks || 0 };
  const weakest = (Object.keys(target) as (keyof typeof target)[]).filter((k) => r[k] < target[k]).sort((a, b) => r[a] / target[a] - r[b] / target[b])[0] ?? "none";
  const [head, body] = advice[weakest];
  const rows = [["hook", "Hook rate", "stopped"], ["hold", "Hold rate", "of those stayed"], ["click", "Click rate", "clicked"], ["buy", "Page rate", "of clicks bought"]] as const;
  return (
    <div className="grid overflow-hidden rounded-2xl lg:grid-cols-2">
      <form className="grid content-start gap-4 bg-white p-6 text-ink md:p-9" onSubmit={(e) => e.preventDefault()}>
        <p className="leading-snug">Copy these five numbers from your ads manager. Nothing you type leaves this page.</p>
        {fields.map((f) => (
          <label key={f.id} className="grid grid-cols-[1fr_8.5rem] items-center gap-4 font-semibold">
            {f.label}
            <input type="number" inputMode="numeric" min={0} value={v[f.id]} onChange={(e) => setV({ ...v, [f.id]: Math.max(0, Number(e.target.value)) })}
              className="h-12 w-full rounded-lg border-2 border-ink/60 px-3 text-right font-bold tabular-nums" />
          </label>
        ))}
      </form>
      <div className="bg-amber p-6 text-ink md:p-9">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
          {rows.map(([k, name, tail]) => (
            <div key={k} className={k === weakest ? "rounded-lg bg-ink p-3 text-white" : "p-3"}>
              <dt className="font-bold">{name}</dt>
              <dd><span className="font-display text-5xl font-bold leading-none">{pct(r[k])}</span> <span className="block text-base leading-tight">{tail}</span></dd>
            </div>
          ))}
        </dl>
        <div aria-live="polite" className="mt-6 px-3"><h3 className="t-2">{head}</h3><p className="mt-2 leading-snug">{body}</p></div>
        <p className="mt-5 px-3 text-base leading-snug">Compared with our working targets: 25% hook, 30% hold, 1% click, 2% page. Yours will vary by platform and price.</p>
      </div>
    </div>
  );
}
