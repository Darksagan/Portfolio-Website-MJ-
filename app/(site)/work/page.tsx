import type { Metadata } from "next";
import Image from "next/image";
import { CarouselPost } from "@/components/carousel-post";
import { CutRail } from "@/components/cut-rail";
import { AdCard, CallToAction, PageHead, SiteCard } from "@/components/ui";
import { ads, carousels, posts, sites } from "@/lib/work";

export const metadata: Metadata = { title: "Work: UGC videos and social media", description: "Vertical ads, brand films, social carousels and live websites, with a breakdown of why each one is cut the way it is.", alternates: { canonical: "/work" } };

export default function Work() {
  return (
    <>
      <PageHead title="Watch it like a customer would." img="/img/head-coast.jpg" pos="60% 40%">
        <p>Fast, with your thumb ready. Then open a breakdown and see why it&apos;s cut that way. Everything here is a sample for an invented brand.</p>
        <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2 text-lg">
          {[["#vertical", "UGC"], ["#social", "Social media"], ["#films", "Bigger films"], ["#websites", "Websites"]].map(([h, l]) => <a key={h} href={h} className="rounded-lg bg-white/45 px-4 py-2 font-bold hover:bg-white">{l}</a>)}
        </nav>
      </PageHead>
      <section id="vertical" className="on-dark overflow-hidden bg-ink py-16 text-white md:py-24">
        <div className="wrap mb-9"><h2 className="t-1">UGC videos</h2><p className="lede mt-3 max-w-[38rem]">Fifteen for Reels, TikTok and Shorts. Written to work with the sound off, because it usually is.</p></div>
        <CutRail />
      </section>
      <section id="social" className="bg-stone py-20 md:py-28">
        <div className="wrap">
          <h2 className="t-1">Social that has a job</h2>
          <p className="lede mb-12 mt-3 max-w-[40rem]">One carousel to swipe, one to save, one to share. Go on, swipe them.</p>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{carousels.map((c) => <CarouselPost key={c.id} post={c} />)}</div>
          <h3 className="t-2 mt-20">Local business stories</h3>
          <p className="mb-8 mt-3 max-w-[40rem]">Concept stories for the kind of cafés, restaurants and contractors where the job is simple: say what you do and when you&apos;re open.</p>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {posts.map((p) => (
              <li key={p.src}><Image src={p.src} alt={p.alt} width={720} height={1280} sizes="(min-width:768px) 22vw, 46vw" className="aspect-[9/16] w-full rounded-xl object-cover" /><p className="mt-2 text-base font-semibold leading-snug">{p.label}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section id="films" className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="t-1">Bigger films, taken apart</h2>
          <p className="lede mb-12 mt-3 max-w-[40rem]">Seven spots, from five seconds to a minute. Each breakdown covers the problem, the angle, every beat, and what we&apos;d change next.</p>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">{ads.map((a, i) => <div key={a.slug} className={i === 0 ? "md:col-span-2" : ""}><AdCard ad={a} wide={i === 0} /></div>)}</div>
        </div>
      </section>
      <section id="websites" className="border-t-4 border-ink py-20 md:py-28">
        <div className="wrap">
          <h2 className="t-1">The add-on: websites</h2>
          <p className="lede mb-12 mt-3 max-w-[40rem]">Not mockups. Three live pages, written, designed and built here to match their ads.</p>
          <div className="grid gap-x-8 gap-y-14 lg:grid-cols-3">{sites.map((s) => <SiteCard key={s.slug} site={s} />)}</div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
