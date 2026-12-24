import Image from "next/image";
import { report } from "@/lib/samples";
import { SampleTag } from "./ui";

export function Report() {
  const best = (k: "hook" | "hold" | "click") => Math.max(...report.rows.map((r) => r[k]));
  const cell = (on: boolean) => `px-3 py-3 font-display text-3xl font-bold leading-none tabular-nums md:text-4xl ${on ? "text-rust" : ""}`;
  return (
    <div className="overflow-hidden rounded-2xl bg-white text-ink">
      <div className="grid gap-4 p-6 md:grid-cols-[1fr_1.6fr] md:p-9">
        <div><h3 className="t-2">{report.title}</h3><p className="mt-3">{report.sample && <SampleTag>Sample report, invented numbers</SampleTag>}</p></div>
        <p className="lede">{report.read}</p>
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Sample weekly report table">
        <table className="w-full text-left md:min-w-[46rem]">
          <thead className="bg-stone"><tr>{["Opening", "Stopped", "Stayed", "Clicked", "Cost per sale", "What we do next"].map((h, i) => <th key={h} scope="col" className={`${i > 2 ? "max-md:hidden" : ""} px-3 py-3 font-bold first:pl-6 md:first:pl-9`}>{h}</th>)}</tr></thead>
          <tbody>
            {report.rows.map((r) => (
              <tr key={r.video} className="border-t-2 border-stone">
                <th scope="row" className="py-3 pl-6 pr-3 md:pl-9"><span className="flex items-center gap-3"><Image src={`/video/${r.video}.jpg`} alt="" width={54} height={72} className="h-[4.5rem] w-[3.25rem] rounded-md object-cover" /><span className="font-bold leading-tight">{r.name}<span className="mt-1 block text-base font-semibold text-rust md:hidden">{r.verdict}</span></span></span></th>
                <td className={cell(r.hook === best("hook"))}>{r.hook}%</td><td className={cell(r.hold === best("hold"))}>{r.hold}%</td><td className={`max-md:hidden ${cell(r.click === best("click"))}`}>{r.click}%</td><td className={`max-md:hidden ${cell(r.cost === "$31")}`}>{r.cost}</td>
                <td className="px-3 py-3 pr-6 font-bold leading-tight max-md:hidden">{r.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
