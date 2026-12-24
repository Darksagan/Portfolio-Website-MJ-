import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { Film, type Chapter } from "@/components/film";
import { HookPicker, Replies } from "@/components/film-parts";
import { AuditSample } from "@/components/audit-sample";
import { FeedPhone } from "@/components/feed-phone";
import { MonthPlan } from "@/components/month-plan";
import { Packages } from "@/components/packages";
import { Report } from "@/components/report";
import { ScrubTile } from "@/components/scrub-tile";
import { CallToAction, SampleTag } from "@/components/ui";
import { showSamples, testimonials } from "@/lib/samples";
import { faqs } from "@/lib/services";
import { site } from "@/lib/site";
import { adBySlug, carousels } from "@/lib/work";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const chapters: Chapter[] = [
  {
    id: "open", name: "Three seconds", video: "road", screens: 2.9,
    children: (
      <div className="shade">
        <h1 className="t-hero max-w-[11ch]">You get three seconds. We make them sell.</h1>
        <p className="t-2 mt-6 max-w-[21ch] font-bold leading-[1.08] tracking-[-0.03em] md:max-w-[25ch]">UGC videos and social media management for businesses that need customers, not just posts.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/free-social-media-audit" className="btn btn-amber">Get my free audit</Link>
          <Link href="/work" className="btn btn-line max-sm:hidden">See the work</Link>
        </div>
      </div>
    ),
  },
  {
    id: "stop", name: "Stop them", video: "city", screens: 3.2,
    children: (
      <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-[24vw]">
        <div className="shade">
          <h2 className="t-page">Stop them.</h2>
          <p className="lede mt-4 max-w-[27rem]">UGC is video that looks like a customer made it. People stop for people, and the first line decides if they stay. Try a few on this shot.</p>
          <Link href="/services#ugc" className="link mt-4 inline-block max-md:hidden">What you get with UGC</Link>
        </div>
        <div className="shade"><HookPicker /></div>
      </div>
    ),
  },
  {
    id: "keep", name: "Keep them", video: "coast", screens: 3,
    children: (
      <div className="shade max-w-[34rem]">
        <h2 className="t-page">Keep them.</h2>
        <p className="lede mt-4">Most people aren&apos;t ready to buy today. We run your accounts every week, so you&apos;re the one they remember when they are.</p>
        <Link href="/work#social" aria-label="Swipe the social carousels" className="mt-6 flex gap-2.5">
          {carousels[1].slides.slice(0, 4).map((s, i) => (
            <span key={s.img} className={`relative aspect-[4/5] flex-1 overflow-hidden rounded-md shadow-xl transition-transform duration-300 ease-punch hover:-translate-y-2 ${i === 3 ? "max-sm:hidden" : ""}`}>
              <Image src={s.img} alt="" fill sizes="200px" className="object-cover" style={{ objectPosition: s.pos }} />
              <span className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent to-65%" />
              <span className="absolute inset-x-2.5 bottom-2.5 text-[0.95rem] font-bold leading-[1.05] tracking-tight">{s.head}</span>
            </span>
          ))}
        </Link>
        <Link href="/services#social" className="link mt-5 inline-block">What social media management covers</Link>
      </div>
    ),
  },
  {
    id: "bring", name: "Bring them in", video: "house", screens: 3.4,
    children: (
      <div className="grid items-center gap-6 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div className="shade">
          <h2 className="t-page">Bring them in.</h2>
          <p className="lede mt-4 max-w-[28rem]">A comment is a customer at the door. We answer yours in your voice, so nobody turns around and leaves. Pick a business and see.</p>
          <Link href="/contact?for=social" className="link mt-4 inline-block max-md:hidden">Ask us to run your accounts</Link>
        </div>
        <Replies />
      </div>
    ),
  },
];

export default function Home() {
  const [coat, luma, glow, camina, urban, travel, course] = ["long-coat", "luma-bag", "luxe-glow", "camina-rivera", "urban-style", "travel", "ai-course"].map((s) => adBySlug(s)!);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, url: site.url, email: site.email, description: site.description, foundingDate: "2019", founder: { "@type": "Person", name: "Marcus Johnson", sameAs: site.linkedin }, areaServed: { "@type": "Country", name: "United States" }, knowsAbout: ["UGC videos", "Social media management", "Social media audits"] }) }} />
      <Film chapters={chapters} intro />

      <section className="on-dark overflow-hidden bg-ink py-24 text-bone md:py-36" id="ugc">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
          <div>
            <h2 className="t-page max-w-[11ch]">People skip ads. They watch people.</h2>
            <p className="lede mt-7 max-w-[36rem]">So we make videos that belong in the feed: a grilled cheese pulled apart, a leak behind a wall, a wet jacket at a bus stop. They feel like a post and work like an ad. You send photos of what you sell, and you never have to go on camera.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact?for=ugc" className="btn btn-amber">Ask about UGC</Link>
              <Link href="/work#vertical" className="btn btn-line">Watch all fifteen</Link>
            </div>
          </div>
          <FeedPhone className="mx-auto w-full max-w-[19rem]" />
        </div>
      </section>

      <section className="py-24 md:py-36" id="social">
        <div className="wrap">
          <div className="mb-10 grid items-end gap-6 md:grid-cols-[1.5fr_1fr]">
            <h2 className="t-page max-w-[12ch]">A month of social, off your plate.</h2>
            <p className="lede">Three posts a week, each with a job. Choose the business closest to yours and open any day.</p>
          </div>
          <MonthPlan />
        </div>
      </section>

      <section className="bg-steel py-24 md:py-36" id="audit">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div className="self-center">
            <h2 className="t-page max-w-[9ch]">First, the free audit.</h2>
            <p className="lede mt-6 max-w-[30rem]">We go through your social accounts and your website, find what&apos;s costing you customers and tell you what to fix first. It&apos;s yours to keep, whether you hire us or not.</p>
            <Link href="/free-social-media-audit" className="btn btn-ink mt-8">Get my free audit</Link>
          </div>
          <AuditSample />
        </div>
      </section>

      <section className="bg-white/60 py-24 md:py-36" id="packages">
        <div className="wrap">
          <h2 className="t-1 max-w-[14ch]">Take one, or let them feed each other.</h2>
          <Packages />
        </div>
      </section>

      {showSamples && (
        <section className="py-24 md:py-36">
          <div className="wrap">
            <h2 className="t-1 mb-12 max-w-[13ch]">What the report looks like.</h2>
            <Report />
            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.quote}>
                  <blockquote className="t-3 font-semibold tracking-[-0.02em]">{t.quote}</blockquote>
                  <figcaption className="mt-4 leading-snug">{t.name}, {t.role}{t.sample && <span className="mt-2 block"><SampleTag>Sample quote</SampleTag></span>}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="on-dark bg-ink pt-24 text-bone md:pt-36">
        <div className="wrap mb-12 grid items-end gap-6 md:grid-cols-[1.5fr_1fr]">
          <h2 className="t-1 max-w-[13ch]">And when you want the big film.</h2>
          <p className="lede"><span className="[@media(hover:none)]:hidden">Move across one to play it.</span><span className="hidden [@media(hover:none)]:inline">Scroll past one to play it.</span> Open it and we&apos;ll show you how it works, shot by shot. All samples for invented brands.</p>
        </div>
        <div className="grid gap-1 md:grid-cols-12">
          <ScrubTile ad={coat} className="md:col-span-12 md:!aspect-[21/9]" sizes="100vw" />
          <ScrubTile ad={travel} className="md:col-span-6" sizes="(min-width:768px) 50vw, 100vw" />
          <ScrubTile ad={glow} className="md:col-span-6" sizes="(min-width:768px) 50vw, 100vw" />
          {[luma, camina, course, urban].map((ad) => <ScrubTile key={ad.slug} ad={ad} small className="md:col-span-3" sizes="(min-width:768px) 25vw, 100vw" />)}
        </div>
      </section>

      <section className="bg-stone py-24 md:py-36">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div><h2 className="t-1 max-w-[9ch]">Before you ask.</h2><Link href="/services#faq" className="link mt-6 inline-block">Read all the questions</Link></div>
          <Faq items={faqs.slice(0, 5)} />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
