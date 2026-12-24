import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuditSample } from "@/components/audit-sample";
import { Faq } from "@/components/faq";
import { MonthPlan } from "@/components/month-plan";
import { CallToAction, PageHead } from "@/components/ui";
import { VerticalAd } from "@/components/vertical-ad";
import { industries, industryBySlug } from "@/lib/industries";
import { faqLd, JsonLd } from "@/lib/ld";
import { site } from "@/lib/site";
import { businesses } from "@/lib/social";
import { cuts } from "@/lib/work";

export const dynamicParams = false;
export const generateStaticParams = () => industries.map((i) => ({ industry: i.slug }));
type Props = { params: Promise<{ industry: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = industryBySlug((await params).industry);
  return i ? { title: `Social media management for ${i.plural}`, description: i.description, alternates: { canonical: `/social-media-management/${i.slug}` }, openGraph: { images: [i.img] } } : {};
}

export default async function IndustryPage({ params }: Props) {
  const i = industryBySlug((await params).industry);
  if (!i) notFound();
  const biz = businesses.find((b) => b.id === i.biz)!;
  const cut = cuts.find((c) => c.id === i.cut)!;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: `Social media management for ${i.plural}`, description: i.description, provider: { "@type": "ProfessionalService", name: site.name, url: site.url }, areaServed: { "@type": "Country", name: "United States" }, url: `${site.url}/social-media-management/${i.slug}` }} />
      <JsonLd data={faqLd(i.faqs)} />
      <PageHead title={i.headline} img={i.img} pos={i.pos}>
        <p>{i.lede}</p>
        <Link href="/free-social-media-audit" className="btn btn-amber mt-7">Get my free audit</Link>
      </PageHead>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_19rem] lg:gap-24">
          <div>
            <h2 className="t-1 max-w-[15ch]">What works on social media for {i.plural}</h2>
            <div className="mt-10 grid gap-9">
              {i.stop.map((s) => <div key={s.title} className="border-t-4 border-ink pt-5 md:grid md:grid-cols-[1fr_1.5fr] md:gap-10"><h3 className="t-2">{s.title}</h3><p className="lede max-md:mt-3">{s.body}</p></div>)}
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[19rem] self-center"><VerticalAd video={cut.id} cues={cut.cues} alt={cut.alt} className="rounded-2xl" /><figcaption className="mt-3 leading-snug">A UGC sample we made for an invented brand. <Link href="/work" className="link">Watch all our UGC videos</Link></figcaption></figure>
        </div>
      </section>

      <section className="bg-white/60 py-20 md:py-28">
        <div className="wrap"><h2 className="t-1 mb-10 max-w-[16ch]">A sample month</h2><MonthPlan only={i.biz} /></div>
      </section>

      <section className="bg-steel py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div className="self-center"><h2 className="t-1 max-w-[12ch]">What our free audit might find.</h2><p className="lede mt-5 max-w-[30rem]">Send us your accounts and your website. We&apos;ll tell you what&apos;s costing you customers and what to fix first.</p><Link href="/free-social-media-audit" className="btn btn-ink mt-7">Get my free audit</Link></div>
          <AuditSample found={i.audit} label={biz.name.toLowerCase().replace("home services", "plumbing company").replace("real estate", "real estate agent").replace("online shop", "online store")} />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="t-1 max-w-[15ch]">Three habits worth dropping</h2>
          <dl className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">{i.mistakes.map((m) => <div key={m.wrong}><dt className="t-3 font-bold">{m.wrong}</dt><dd className="mt-3 border-l-4 border-rust pl-4 leading-snug">{m.better}</dd></div>)}</dl>
        </div>
      </section>

      <section className="bg-stone py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div><h2 className="t-1 max-w-[9ch]">Before you ask.</h2><Link href="/services#faq" className="link mt-6 inline-block">More questions</Link></div>
          <Faq items={i.faqs} />
        </div>
      </section>

      <section className="py-14"><div className="wrap flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold"><span>We also work with:</span>{industries.filter((x) => x.slug !== i.slug).map((x) => <Link key={x.slug} href={`/social-media-management/${x.slug}`} className="link">{x.name}</Link>)}</div></section>
      <CallToAction />
    </>
  );
}
