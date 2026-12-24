import type { Metadata } from "next";
import Image from "next/image";
import { Figtree } from "next/font/google";
import { CaminaForm } from "@/components/camina-form";
export const metadata: Metadata = { title: "Camina Rivera Realty, agent site concept" };
const f = Figtree({ subsets: ["latin"] });
const H = { fontFamily: "inherit", letterSpacing: "-0.035em" };
const homes = [["/img/cam-pool.jpg", "Palm Court", "Six beds, guest house, that pool", "$4.2m"], ["/img/cam-dusk.jpg", "Heron Lane", "Four beds, water on two sides", "$1.9m"], ["/img/cam-living.jpg", "Bay Tower 12", "Three beds, double-height, skyline", "$2.6m"]];

export default function Camina() {
  return (
    <main className={`${f.className} bg-white text-[#14323a]`}>
      <header className="flex items-center justify-between px-5 py-5 md:px-10"><span className="text-xl font-extrabold tracking-tight">Camina Rivera</span><nav className="flex gap-5 font-bold"><a href="#buy">Buy</a><a href="#sell">Sell</a></nav></header>
      <section className="grid md:min-h-[78svh] md:grid-cols-2">
        <div className="flex flex-col justify-between gap-10 bg-[#c92a41] p-6 text-white md:p-10">
          <h1 style={H} className="text-[clamp(3rem,6vw,6rem)] !leading-[0.94] font-extrabold">Homes get sold. People get looked after.</h1>
          <div className="flex flex-wrap gap-3 text-lg font-bold"><a href="#sell" className="grid min-h-14 place-items-center rounded-xl bg-white px-6 text-[#c92a41]">What&apos;s my home worth?</a><a href="#buy" className="grid min-h-14 place-items-center rounded-xl px-6 ring-2 ring-white ring-inset">Show me homes</a></div>
        </div>
        <Image src="/img/cam-agent.jpg" alt="Camina Rivera in a coral blazer" width={1600} height={900} preload sizes="(min-width:768px) 50vw, 100vw" className="h-full max-h-[88svh] min-h-80 w-full object-cover object-[62%_20%]" />
      </section>
      <section id="buy" className="px-5 py-16 md:px-10 md:py-24"><h2 style={H} className="text-[clamp(2.4rem,4.6vw,4.4rem)] !leading-none font-extrabold">Listed this month</h2>
        <div className="mt-9 grid gap-8 md:grid-cols-[1.5fr_1fr_1fr] md:gap-5">{homes.map(([s, n, d, p]) => <article key={n}><Image src={s} alt={`${n} home`} width={1200} height={900} sizes="(min-width:768px) 45vw, 100vw" className="h-72 w-full rounded-3xl object-cover md:h-96" /><h3 style={{ ...H }} className="mt-4 flex justify-between text-2xl !leading-tight font-extrabold"><span>{n}</span><span>{p}</span></h3><p>{d}</p></article>)}</div></section>
      <section id="sell" className="bg-[#14323a] px-5 py-16 text-white md:px-10 md:py-24"><div className="grid gap-10 md:grid-cols-2 md:gap-20"><div><h2 style={H} className="text-[clamp(2.4rem,4.6vw,4.4rem)] !leading-none font-extrabold">Curious what it&apos;s worth?</h2><p className="mt-5 max-w-[30rem] text-xl leading-snug">Tell me the address. I&apos;ll look at what sold nearby and call you with a real number and how I got to it. No pressure to list.</p></div><CaminaForm /></div></section>
    </main>
  );
}
