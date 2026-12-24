import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HookCalculator } from "@/components/hook-calculator";
import { CallToAction, PageHead } from "@/components/ui";
import { articles, glossary } from "@/lib/lore";

export const metadata: Metadata = { title: "Marketing lore: what we know about ads that sell", description: "Short, practical reads on hooks, UGC and landing pages, plus a free calculator that finds the weak part of your ad.", alternates: { canonical: "/lore" } };

export default function Lore() {
  const [first, ...rest] = articles;
  return (
    <>
      <PageHead title="Things we keep telling people." img="/img/head-city.jpg" pos="50% 40%"><p>What we&apos;ve picked up from making ads and pulling other people&apos;s apart. Take whatever&apos;s useful.</p></PageHead>
      <section className="py-20 md:py-28">
        <div className="wrap">
          <Link href={`/lore/${first.slug}`} className="group grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl"><Image src={first.img} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-500 ease-punch group-hover:scale-105" /></div>
            <div><h2 className="t-1">{first.title}</h2><p className="lede mt-4">{first.summary}</p><span className="link mt-5 inline-block">Read it, {first.minutes} minutes</span></div>
          </Link>
          <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {rest.map((a) => <Link key={a.slug} href={`/lore/${a.slug}`} className="border-t-4 border-ink pt-5"><h2 className="t-2">{a.title}</h2><p className="mt-3 leading-snug">{a.summary}</p><span className="link mt-4 inline-block">Read it, {a.minutes} minutes</span></Link>)}
          </div>
        </div>
      </section>
      <section className="on-dark bg-ink py-20 text-white md:py-28" id="calculator">
        <div className="wrap"><h2 className="t-1 max-w-[14ch]">Which part of your ad is broken?</h2><p className="lede mb-10 mt-4 max-w-[38rem]">Five numbers in, one thing to fix out.</p><HookCalculator /></div>
      </section>
      <section className="py-20 md:py-28">
        <div className="wrap"><h2 className="t-1">Ad words, in plain English</h2>
          <dl className="mt-10 grid gap-x-14 gap-y-7 md:grid-cols-2">{glossary.map(([t, d]) => <div key={t}><dt className="t-3 font-display font-bold">{t}</dt><dd className="mt-1 max-w-[36rem] leading-snug">{d}</dd></div>)}</dl></div>
      </section>
      <CallToAction />
    </>
  );
}
