import type { Metadata } from "next";
import Image from "next/image";
import { Schibsted_Grotesk } from "next/font/google";
import { DemoButton } from "@/components/demo-button";
export const metadata: Metadata = { title: "LUMA bag, product page concept" };
const f = Schibsted_Grotesk({ subsets: ["latin"] });
const H = { fontFamily: "inherit", letterSpacing: "-0.045em" };

export default function Luma() {
  return (
    <main className={`${f.className} bg-[#dbe9e9] pb-24 text-[#1c1812]`}>
      <header className="flex items-center justify-between px-5 py-5 md:px-10"><span className="text-3xl font-bold tracking-[-0.06em]">luma</span><span className="font-semibold">Bag (0)</span></header>
      <section className="grid items-center gap-8 px-5 pb-14 md:grid-cols-[1fr_1.35fr] md:px-10">
        <div>
          <h1 style={H} className="text-[clamp(2.9rem,5.6vw,5.6rem)] !leading-[0.95] font-bold">Give your shoulder the day off.</h1>
          <p className="mt-5 max-w-[28rem] text-xl leading-snug">The LUMA carries a laptop, a bottle and a gym clothes across your body, so your tote can go back to groceries.</p>
          <p className="mt-6 text-2xl font-bold">$168</p>
          <DemoButton label="Add to bag" done="Added. Just pretend." className="mt-3 min-h-14 w-full max-w-sm rounded-full bg-[#1c1812] px-8 text-lg font-bold text-white hover:bg-[#7a5c33]" />
          <p className="mt-3 text-base">Arrives by Friday. Free returns for 30 days.</p>
        </div>
        <Image src="/img/luma-mint.jpg" alt="Tan LUMA bag with crossbody strap and side bottle pocket" width={1600} height={900} preload sizes="(min-width:768px) 58vw, 100vw" className="aspect-[5/4] w-full rounded-[2.5rem] object-cover" />
      </section>
      <section className="grid gap-4 px-5 md:grid-cols-3 md:px-10">
        {[["/img/luma-street.jpg", "Strap up, hands free", "A wide strap that sits flat over a coat.", "48% 50%"], ["/img/luma-studio.jpg", "Bottle on the outside", "Because lids lie, and laptops drown.", "60% 50%"], ["/img/luma-rack.jpg", "Fits the whole day", "15-inch laptop, shoes, lunch, and the thing you forgot.", "45% 50%"]].map(([s, h, p, pos]) => (
          <figure key={h} className="overflow-hidden rounded-[2rem] bg-white"><Image src={s} alt="" width={900} height={900} sizes="(min-width:768px) 32vw, 100vw" className="aspect-[4/3.6] w-full object-cover" style={{ objectPosition: pos }} /><figcaption className="p-6"><h2 style={H} className="text-3xl !leading-none font-bold">{h}</h2><p className="mt-2 leading-snug">{p}</p></figcaption></figure>
        ))}
      </section>
      <section className="grid gap-8 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <h2 style={H} className="text-[clamp(2.4rem,4.4vw,4.4rem)] !leading-[0.98] font-bold">What people ask before they buy</h2>
        <dl className="grid gap-6">{[["Will my laptop fit?", "Up to 15 inches, in a padded sleeve that opens flat for airport trays."], ["Is it heavy empty?", "Lighter than most laptops. You'll notice what's in it, not the bag."], ["What if I hate it?", "Send it back within 30 days. We pay the shipping."]].map(([q, a]) => <div key={q}><dt className="text-xl font-bold">{q}</dt><dd className="mt-1">{a}</dd></div>)}</dl>
      </section>
      <div className="fixed inset-x-3 bottom-3 z-10 flex items-center justify-between gap-4 rounded-full bg-white p-2 pl-6 shadow-xl md:left-auto md:w-[26rem]"><span className="font-bold">LUMA bag, $168</span><DemoButton label="Add to bag" done="Added" className="min-h-12 rounded-full bg-[#1c1812] px-6 font-bold text-white" /></div>
    </main>
  );
}
