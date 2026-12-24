import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CallToAction, PageHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About Marcus Johnson and LTP", description: "LTP Media Agency is run by Marcus Johnson, who makes UGC videos and manages social media for businesses.", alternates: { canonical: "/about" } };

const skills = [
  { name: "UGC video", what: "Ideas, scripts, directing, editing for feeds and captions.", see: ["/work#vertical", "Fifteen UGC videos"] },
  { name: "Social media management", what: "Monthly plans, posts, replies and reports people read.", see: ["/services#month", "A sample month"] },
  { name: "Creative strategy", what: "Finding the reason to stop, then testing different openings.", see: ["/work/long-coat", "The coat film breakdown"] },
  { name: "Design and build", what: "Landing pages and sites in Next.js, TypeScript and Tailwind. This one included.", see: ["/work#websites", "Live sites"] },
];

export default function About() {
  return (
    <>
      <PageHead title="Hi, I'm Marcus. I make UGC and run social media." img="/img/head-desert.jpg" pos="50% 40%"><p>I started LTP in 2019, and I&apos;ve spent more than ten years in digital, across design, development and marketing.</p></PageHead>
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="prose-ltp lede max-w-[40rem]">
            <h2 className="!mt-0">Why the two go together</h2>
            <p>Plenty of businesses pay for nice videos and then post them once. Others post every day and have nothing worth watching.</p>
            <p>Good videos need someone running the account. A busy account needs good videos. Split them up and each one makes the other look bad.</p>
            <p>So LTP does both. I make the videos, run the page and answer the people who turn up, and what I learn from the comments goes into the next video.</p>
            <p>You don&apos;t have to be on camera for any of it. Send me photos of what you sell and tell me who you want to reach.</p>
            <p>Making videos is the easy part. Knowing what makes someone stop, trust you and get in touch is the job.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 self-start">
            {[["/img/head-coast.jpg", "Still from the Harrow coat film"], ["/img/serum-bottle.jpg", "Still from the Luxe Glow spot"], ["/img/atoll-air.jpg", "Still from the travel spot"], ["/img/luma-mint.jpg", "Still from the LUMA film"]].map(([s, a]) => <Image key={s} src={s} alt={a} width={800} height={1000} sizes="(min-width:1024px) 20vw, 46vw" className="aspect-[4/5] rounded-xl object-cover" />)}
          </div>
        </div>
      </section>
      <section className="bg-stone py-20 md:py-28" id="hiring">
        <div className="wrap">
          <h2 className="t-1 max-w-[14ch]">Hiring? Here&apos;s the short version.</h2>
          <p className="lede mt-4 max-w-[40rem]">I&apos;m open to the right role as well as the right client. Each skill below links to concept work you can check.</p>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {skills.map((s) => <div key={s.name} className="border-t-4 border-ink pt-4"><h3 className="t-2">{s.name}</h3><p className="mt-2 leading-snug">{s.what}</p><Link href={s.see[0]} className="link mt-2 inline-block">{s.see[1]}</Link></div>)}
          </div>
          <div className="mt-12 flex flex-wrap gap-3"><a href={site.linkedin} className="btn btn-ink">See my LinkedIn</a><a href={`mailto:${site.email}?subject=${encodeURIComponent("A role for Marcus")}`} className="btn btn-line">Email me about a role</a></div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
