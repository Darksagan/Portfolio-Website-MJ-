import Link from "next/link";
import { addOn, packages } from "@/lib/services";

/** The two services, together or apart, with websites as an add-on. */
export function Packages() {
  return (
    <>
      <ul className="mt-12 grid gap-5 lg:grid-cols-3">
        {packages.map((l, i) => (
          <li key={l.name} className={`flex flex-col rounded-2xl p-7 md:p-8 ${["bg-steel", "bg-amber", "on-dark bg-ink text-white"][i]}`}>
            <h3 className="t-2">{l.name}</h3>
            <p className="mt-1.5 text-lg font-bold">{l.cost}</p>
            <p className="mt-4 leading-snug">{l.what}</p>
            <ul className="mb-8 mt-5 grid gap-2">{l.points.map((x) => <li key={x} className="border-t border-current/30 pt-2 font-semibold leading-snug">{x}</li>)}</ul>
            <Link href={l.href} className={`btn mt-auto self-start ${i === 2 ? "btn-amber" : "btn-ink"}`}>{l.cta}</Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[46rem] leading-snug"><strong>{addOn.name}</strong> {addOn.body} <Link href="/work#websites" className="link">See three we made</Link></p>
    </>
  );
}
