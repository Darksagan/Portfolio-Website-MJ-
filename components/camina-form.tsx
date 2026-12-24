"use client";
import { useState } from "react";
export function CaminaForm() {
  const [done, setDone] = useState(false);
  if (done) return <p className="rounded-3xl bg-white p-8 text-xl font-bold text-[#14323a]" role="status">That&apos;s where Camina would call you back. This is a concept page, so nothing was sent.</p>;
  return (
    <form className="grid gap-4 rounded-3xl bg-white p-6 text-[#14323a] md:p-8" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <label className="font-bold">Street address<input required className="mt-1 h-13 w-full rounded-xl border-2 border-[#14323a]/60 px-4" /></label>
      <label className="font-bold">When might you sell?<select className="mt-1 h-13 w-full rounded-xl border-2 border-[#14323a]/60 bg-white px-4"><option>Just curious</option><option>Within six months</option><option>As soon as I can</option></select></label>
      <button className="min-h-14 rounded-xl bg-[#c92a41] px-6 text-lg font-bold text-white hover:bg-[#14323a]">Get my valuation</button>
    </form>
  );
}
