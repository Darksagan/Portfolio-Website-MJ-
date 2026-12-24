import type { Metadata } from "next";
import Image from "next/image";
import { Report } from "@/components/report";
import { CallToAction, PageHead } from "@/components/ui";
import { showSamples } from "@/lib/samples";
import { businesses } from "@/lib/social";

export const metadata: Metadata = { title: "Process: from free audit to a managed feed", description: "Six steps from free audit to monthly report: what we do, what you do and what you get.", alternates: { canonical: "/process" } };

const steps = [
  { name: "Audit", we: "Go through your social accounts and your website the way a new customer would.", you: "Send the links. That's it.", get: "A free audit: what's wrong, what it costs you and what to fix first." },
  { name: "Plan", we: "Turn the questions customers really ask into videos and posts for the month.", you: "Approve it, or cross things out. Nothing goes live without you.", get: "A month you can see on one page." },
  { name: "Make", we: "Write the scripts, make the videos and posts, edit and caption them.", you: "Send photos of your product or place. You stay off camera.", get: "Finished videos and posts in every size." },
  { name: "Post", we: "Publish at the right times and keep the week moving.", you: "Run your business.", get: "An account that looks open, because it is." },
  { name: "Reply", we: "Answer comments and messages in your voice, and pass the tricky ones to you.", you: "Tell us your prices, hours and what you'd never say.", get: "Questions answered while people still care." },
  { name: "Report", we: "Check what got seen, saved, clicked and booked. Do more of that.", you: "Read one page a month.", get: "A better plan than last month's." },
];

const note = "rounded-xl bg-stone p-6 text-xl font-semibold leading-snug";
const cafe = businesses[0];
const example = [
  <div key="t" className="grid gap-3">
    <p className={note}>The link in your bio opens last year&apos;s menu.</p>
    <p className={note}>Nine messages with no reply, two asking to book.</p>
    <p className="rounded-xl bg-ink p-6 text-xl font-semibold leading-snug text-white">Fix first: the link. It takes five minutes.</p>
  </div>,

  <ul key="p" className="grid grid-cols-3 gap-2">{cafe.plan.slice(0, 6).map((x) => <li key={x.hook} className="flex min-h-24 items-end rounded-lg bg-steel p-3 font-bold leading-[1.12]">{x.hook}</li>)}</ul>,
  <div key="m" className="grid grid-cols-4 gap-2.5">{["coat-rain", "coat-water", "luma-callout", "travel"].map((id) => <Image key={id} src={`/video/${id}.jpg`} alt="" width={270} height={480} className="aspect-[9/16] w-full rounded-lg object-cover" />)}</div>,
  <p key="s" className={note}>Monday: a video to get seen. Wednesday: a post to build trust. Friday: one clear offer.</p>,
  <div key="r" className="grid gap-2 text-lg leading-snug"><p className="mr-10 justify-self-start rounded-2xl rounded-bl-sm bg-stone px-4 py-3">{cafe.replies[1].ask}</p><p className="ml-10 justify-self-end rounded-2xl rounded-br-sm bg-ink px-4 py-3 text-white">{cafe.replies[1].reply}</p></div>,
  <p key="l" className={note}>What worked, what didn&apos;t, and what we&apos;re changing. In that order, on one page.</p>,
];


export default function Process() {
  return (
    <>
      <PageHead title="You run the business. We run the feed." img="/img/head-road.jpg" pos="60% 60%"><p>Here&apos;s everything that happens after you send us a link, and how little of it lands on you.</p></PageHead>
      <section className="py-16 md:py-24">
        <div className="wrap"><p className="lede max-w-[40rem]">Six steps, using an invented restaurant as the example.</p></div>
        <ol className="wrap mt-6">
          {steps.map((s, i) => (
            <li key={s.name} className="grid gap-x-12 gap-y-7 border-b-4 border-ink py-12 last:border-0 lg:grid-cols-2 lg:py-16">
              <div>
                <h2 className="t-1 flex gap-5"><span className="text-rust" aria-hidden>{i + 1}</span>{s.name}</h2>
                <dl className="mt-6 grid gap-4">
                  {[["We", s.we], ["You", s.you], ["You get", s.get]].map(([k, v]) => <div key={k} className="grid grid-cols-[5rem_1fr] gap-3 leading-snug"><dt className="font-bold">{k}</dt><dd>{v}</dd></div>)}
                </dl>
              </div>
              <div className="self-center">{example[i]}</div>
            </li>
          ))}
        </ol>
        {showSamples && <div className="wrap mt-4 rounded-3xl bg-ink p-3 md:p-5"><Report /></div>}
      </section>
      <section className="on-dark bg-ink py-20 text-white md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-2 md:gap-16">
          <h2 className="t-1 max-w-[12ch]">Things we won&apos;t do.</h2>
          <ul className="grid gap-5 text-xl font-semibold leading-snug">
            <li>Promise you followers or go-viral numbers.</li>
            <li>Invent a customer or fake a review.</li>
            <li>Post something you haven&apos;t approved.</li>
            <li>Buy followers, likes or comments. Ever.</li>
          </ul>
        </div>
      </section>
      <CallToAction title="Step one is free." />
    </>
  );
}
