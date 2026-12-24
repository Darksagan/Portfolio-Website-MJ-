import type { Metadata } from "next";
import { BriefForm } from "@/components/brief-form";
import { PageHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Ask about UGC videos or social media management, or send your links for a free social media audit. We reply by email.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <PageHead title="Tell us what you need." img="/img/head-dusk.jpg" pos="50% 50%"><p>Ask about UGC or social media management, or start with the free audit. We reply by email.</p></PageHead>
      <section className="py-16 md:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <BriefForm />
          <aside>
            <h2 className="t-2">What happens next</h2>
            <ol className="mt-5 grid gap-4">
              {["We go through your accounts and website the way a customer would: on a phone, in a hurry.", "You get the audit by email: what's wrong, what it's costing you and what to fix first.", "Fix it yourself, or ask us to. If you want help, you get a price in writing before anything starts."].map((t, i) => <li key={t} className="grid grid-cols-[2.5rem_1fr] leading-snug"><span className="font-display text-4xl font-bold leading-[0.8] text-rust" aria-hidden>{i + 1}</span>{t}</li>)}
            </ol>
            <h2 className="t-2 mt-12">Rather just write?</h2>
            <a href={`mailto:${site.email}`} className="link mt-3 inline-block break-all text-xl">{site.email}</a>
          </aside>
        </div>
      </section>
    </>
  );
}
