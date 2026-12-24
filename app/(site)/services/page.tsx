import type { Metadata } from "next";
import Link from "next/link";
import { VerticalAd } from "@/components/vertical-ad";
import { CarouselPost } from "@/components/carousel-post";
import { CallToAction, PageHead } from "@/components/ui";
import { carousels, cuts } from "@/lib/work";
import { Faq } from "@/components/faq";
import { AuditSample } from "@/components/audit-sample";
import { MonthPlan } from "@/components/month-plan";
import { Packages } from "@/components/packages";
import { faqs, services } from "@/lib/services";

export const metadata: Metadata = { title: "Services: UGC videos and social media management", description: "UGC videos and full social media management: what you get, who it suits, how it is priced and what a month looks like.", alternates: { canonical: "/services" } };

export default function Services() {
  const pick = (id: string) => cuts.find((c) => c.id === id)!;
  const proof: Record<string, React.ReactNode> = {
    ugc: <div className="grid grid-cols-2 gap-4">{[pick("coat-rain"), pick("coat-water")].map((c, i) => <VerticalAd key={c.id} video={c.id} cues={c.cues} alt={c.alt} className={`rounded-2xl ${i ? "mt-12" : ""}`} />)}</div>,
    social: <div className="mx-auto max-w-[27rem]"><CarouselPost post={carousels[1]} /></div>,
  };
  return (
    <>
      <PageHead title="UGC. Social media, managed." img="/img/head-house.jpg" pos="50% 50%"><p>Two things, done properly. Have us make the videos, run your accounts, or do both so each one makes the other better.</p></PageHead>
      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`py-20 md:py-28 ${i === 1 ? "bg-stone" : ""}`}>
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className={i === 1 ? "lg:order-2" : ""}>
              <h2 className="t-1">{s.name}</h2>
              <p className="mt-4 text-2xl font-bold leading-snug">{s.line}</p>
              <p className="lede mt-4">{s.body}</p>
              <ul className="mt-7 grid gap-2.5">{s.gets.map((g) => <li key={g} className="border-l-4 border-rust pl-4 font-semibold leading-snug">{g}</li>)}</ul>
              <p className="mt-7"><strong>Good fit if:</strong> {s.fit}</p>
              <Link href={`/contact?for=${s.id}`} className="btn btn-ink mt-7">Ask about {s.name.replace("Social", "social")}</Link>
            </div>
            {proof[s.id]}
          </div>
        </section>
      ))}
      <section className="py-20 md:py-28" id="month">
        <div className="wrap">
          <h2 className="t-1 mb-10 max-w-[15ch]">What a managed month looks like.</h2>
          <MonthPlan />
        </div>
      </section>
      <section className="bg-steel py-20 md:py-28" id="audit">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div className="self-center"><h2 className="t-1 max-w-[12ch]">Both start with a free audit.</h2><p className="lede mt-5 max-w-[30rem]">So you know what&apos;s wrong before you spend anything, and we know what&apos;s worth making.</p><Link href="/free-social-media-audit" className="btn btn-ink mt-7">Get my free audit</Link></div>
          <AuditSample />
        </div>
      </section>
      <section className="py-20 md:py-28" id="start">
        <div className="wrap">
          <h2 className="t-1 max-w-[14ch]">Take one, or let them feed each other.</h2>
          <Packages />
        </div>
      </section>
      <section className="on-dark bg-ink py-20 text-white md:py-28" id="faq">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="t-1 max-w-[9ch]">Asked before every first call.</h2>
          <Faq items={faqs} />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
      </section>
      <CallToAction />
    </>
  );
}
