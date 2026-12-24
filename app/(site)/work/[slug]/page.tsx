import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdPlayer } from "@/components/ad-player";
import { VerticalAd } from "@/components/vertical-ad";
import { CallToAction } from "@/components/ui";
import { JsonLd } from "@/lib/ld";
import { site } from "@/lib/site";
import { adBySlug, ads, cuts, hooks } from "@/lib/work";

export const dynamicParams = false;
export const generateStaticParams = () => ads.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ad = adBySlug((await params).slug);
  return ad ? { title: `${ad.brand}: ${ad.title}`, description: ad.summary, alternates: { canonical: `/work/${ad.slug}` }, openGraph: { images: [ad.poster] } } : {};
}

export default async function CaseStudy({ params }: Props) {
  const ad = adBySlug((await params).slug);
  if (!ad) notFound();
  const next = ads[(ads.indexOf(ad) + 1) % ads.length];
  const verticals = ad.cuts.map((id) => {
    const cut = cuts.find((c) => c.id === id);
    const hook = hooks.find((h) => h.video === id);
    return hook && ad.slug === "luma-bag" ? { id, cues: hook.cues, alt: `LUMA ad opening with: ${hook.line}`, label: hook.name } : { id, cues: cut!.cues, alt: cut!.alt, label: cut!.hook };
  });
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "VideoObject", name: `${ad.brand}: ${ad.title}`, description: ad.summary, thumbnailUrl: `${site.url}${ad.poster}`, uploadDate: "2026-12-23T00:00:00Z", duration: `PT${ad.seconds}S`, contentUrl: `${site.url}/video/${ad.film}.mp4` }} />
      <header className="on-dark bg-ink pb-16 pt-32 text-white md:pt-40">
        <div className="wrap">
          <h1 className="t-page max-w-[14ch]">{ad.title}</h1>
          <p className="lede mb-12 mt-6 max-w-[42rem]"><strong>{ad.brand}, {ad.sector.toLowerCase()} concept.</strong> {ad.summary}</p>
          <AdPlayer video={ad.film} poster={ad.poster} beats={ad.beats} title={`${ad.brand} film, ${ad.seconds} seconds`} dark />
        </div>
      </header>
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-16">
          <div><h2 className="t-2">The problem</h2><p className="lede mt-4">{ad.problem}</p></div>
          <div><h2 className="t-2">The angle</h2><p className="lede mt-4">{ad.angle}</p></div>
        </div>
      </section>
      <section className="bg-stone py-20 md:py-28">
        <div className={`wrap grid gap-12 ${verticals.length > 1 ? "" : "md:grid-cols-[19rem_1fr] md:items-center md:gap-20"}`}>
          <div className={verticals.length > 1 ? `grid grid-cols-2 gap-4 md:gap-6 ${verticals.length === 3 ? "md:grid-cols-3 lg:max-w-[54rem]" : "md:grid-cols-4 lg:max-w-[70rem]"}` : ""}>
            {verticals.map((v) => <figure key={v.id}><VerticalAd video={v.id} cues={v.cues} alt={v.alt} className="rounded-2xl" /><figcaption className="mt-3 font-bold leading-snug">{v.label}</figcaption></figure>)}
          </div>
          <div className={verticals.length > 1 ? "grid gap-12 md:grid-cols-2" : "grid gap-12"}>
            <div><h2 className="t-2">What we&apos;d change</h2><p className="lede mt-4 max-w-[38rem]">{ad.change}</p></div>
            <div><h2 className="t-2">What we&apos;d test next</h2><ul className="mt-4 grid gap-2">{ad.test.map((t) => <li key={t} className="border-l-4 border-rust pl-4 text-xl font-semibold leading-snug">{t}</li>)}</ul></div>
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-16">
          <div><h2 className="t-2">What we made</h2><ul className="lede mt-4 grid gap-1.5">{ad.made.map((m) => <li key={m}>{m}</li>)}</ul>{ad.concept && <a href={ad.concept.href} className="btn btn-ink mt-7">{ad.concept.label}</a>}</div>
          <Link href={`/work/${next.slug}`} className="group rounded-2xl bg-amber p-8"><p className="font-bold">Next breakdown</p><p className="t-1 mt-3 font-display font-bold leading-[0.9]">{next.title}</p><p className="link mt-6">{next.brand}</p></Link>
        </div>
      </section>
      <CallToAction title="Want yours pulled apart?" />
    </>
  );
}
