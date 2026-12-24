import type { Metadata } from "next";
import Link from "next/link";
import { AuditSample } from "@/components/audit-sample";
import { BriefForm } from "@/components/brief-form";
import { Faq } from "@/components/faq";
import { PageHead } from "@/components/ui";
import { industries } from "@/lib/industries";
import { faqLd, JsonLd } from "@/lib/ld";

export const metadata: Metadata = {
  title: "Free social media audit for small businesses",
  description: "Send us your social accounts and website. We find what's costing you customers and tell you what to fix first. Free, by email, no call needed.",
  alternates: { canonical: "/free-social-media-audit" },
};

const checks = [
  { name: "Your profile", body: "Name, bio, link, hours and contact buttons. The small settings people judge you by in the first few seconds." },
  { name: "Your posts", body: "What you post, how it opens and whether it gives anyone a reason to stop, trust you or get in touch." },
  { name: "Your replies", body: "Comments, messages and reviews that never got an answer. This is often where customers are being lost." },
  { name: "Your website", body: "What happens after they tap your link, on a phone: how fast it loads, what it says first and how easy it is to act." },
];

const faqs = [
  { q: "Is the audit really free?", a: "Yes. There's no charge, no card and no contract. If you want help fixing what we find, we'll give you a price in writing, and you're free to say no." },
  { q: "What do you need from me?", a: "Links to your social accounts and your website. We never ask for your passwords to do an audit." },
  { q: "How do I get it?", a: "By email. There's no call to book, though we're happy to talk it through if you'd like to." },
  { q: "I barely post. Is it still worth it?", a: "Yes. It's often easier to fix, because the first few changes, such as your link, hours and replies, don't depend on posting at all." },
];

export default function AuditPage() {
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <PageHead title="Get your free social media audit." img="/img/head-dusk.jpg" pos="50% 50%">
        <p>Find out what your social media and website are costing you. We go through all of it and tell you what to fix first.</p>
        <a href="#start" className="btn btn-amber mt-7">Start now</a>
      </PageHead>
      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="t-1 max-w-[14ch]">What we look at</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-2">{checks.map((c) => <div key={c.name} className="border-t-4 border-ink pt-5"><dt className="t-2 font-bold">{c.name}</dt><dd className="lede mt-3 max-w-[34rem]">{c.body}</dd></div>)}</dl>
        </div>
      </section>
      <section className="bg-steel py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20"><div className="self-center"><h2 className="t-1 max-w-[11ch]">What you get back</h2><p className="lede mt-5 max-w-[30rem]">Plain English, in order. What&apos;s wrong, what it&apos;s costing you and how to fix it, even if you do it yourself.</p></div><AuditSample /></div>
      </section>
      <section id="start" className="scroll-mt-16 py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <div><h2 className="t-1 mb-9">Send us your links</h2><BriefForm /></div>
          <aside><h2 className="t-2">See one for your business</h2><ul className="mt-5 grid gap-3 text-lg">{industries.map((i) => <li key={i.slug}><Link href={`/social-media-management/${i.slug}`} className="link">{i.name}</Link></li>)}</ul></aside>
        </div>
      </section>
      <section className="bg-stone py-20 md:py-28"><div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]"><h2 className="t-1 max-w-[9ch]">Before you ask.</h2><Faq items={faqs} /></div></section>
    </>
  );
}
