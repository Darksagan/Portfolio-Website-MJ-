"use client";
import { useState } from "react";

const found = [
  { where: "Instagram", what: "The link in your bio opens last year's menu.", cost: "People who were ready to order give up here.", fix: "Swap the link today. Five minutes.", first: true },
  { where: "Instagram", what: "Nine messages with no reply, two asking to book.", cost: "Those tables went to whoever answered.", fix: "Set up quick replies, then answer daily.", first: true },
  { where: "TikTok", what: "No video since August.", cost: "New people nearby aren't being shown you.", fix: "Three short videos a week, starting with your best dish.", first: false },
  { where: "Facebook", what: "Opening hours don't match your website.", cost: "Someone drove over on a Monday.", fix: "Correct them everywhere at once.", first: true },
  { where: "Website", what: "On a phone, the booking button is four scrolls down.", cost: "Most visitors never see it.", fix: "Move it to the top and keep it there.", first: false },
];

/** What comes back from the free audit, shown on an invented restaurant. */
export function AuditSample() {
  const [at, setAt] = useState(0);
  return (
    <div className="overflow-hidden rounded-2xl bg-white text-ink">
      <p className="border-b-2 border-stone px-5 py-4 font-semibold leading-snug md:px-7">Sample audit for an invented restaurant. Open each one.</p>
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
