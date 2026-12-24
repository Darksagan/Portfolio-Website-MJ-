import type { Metadata } from "next";
import Image from "next/image";
import { Gloock, Karla } from "next/font/google";
import { DemoButton } from "@/components/demo-button";
export const metadata: Metadata = { title: "Luxe Glow, launch page concept" };
const g = Gloock({ subsets: ["latin"], weight: "400" }); const k = Karla({ subsets: ["latin"] });
const H = { fontFamily: g.style.fontFamily, fontWeight: 400, letterSpacing: "-0.02em" };

export default function Luxe() {
  return (
    <main className={`${k.className} bg-[#f3dfe2] text-[#26341c]`}>
      <section className="relative bg-[#26341c]">
        <Image src="/img/serum-face.jpg" alt="Woman with glowing skin smiling at the camera" width={1600} height={900} preload sizes="100vw" className="h-[88svh] w-full object-cover object-[56%_30%] md:ml-auto md:w-[68%]" />
        <div className="absolute inset-0 bg-linear-to-t from-[#26341c]/90 via-[#26341c]/25 to-transparent md:left-[32%] md:right-auto md:w-[24%] md:bg-linear-to-r md:from-[#26341c] md:via-[#26341c]/50" />
        <span style={H} className="absolute left-5 top-6 text-3xl text-white md:left-10">Luxe Glow</span>
        <div className="absolute inset-x-5 bottom-10 max-w-[36rem] text-white md:bottom-16 md:left-10 md:max-w-[40vw]">
          <h1 style={H} className="text-[clamp(3rem,6.4vw,6.4rem)] !leading-[0.96]">&ldquo;What did you change?&rdquo;</h1>
          <p className="mt-5 text-xl leading-snug">One serum, two drops, every morning. That&apos;s the whole answer.</p>
          <a href="#buy" className="mt-7 inline-flex min-h-13 items-center rounded-sm bg-white px-8 text-lg font-bold text-[#26341c] hover:bg-[#f3dfe2]">See the serum, $42</a>
        </div>
      </section>
      <section className="grid md:grid-cols-2">
        <Image src="/img/serum-drop.jpg" alt="A drop of serum on a freckled cheek" width={1200} height={900} sizes="(min-width:768px) 50vw, 100vw" className="h-full min-h-80 w-full object-cover" />
        <div className="self-center px-5 py-16 md:px-16">
          <h2 style={H} className="text-[clamp(2.4rem,4vw,3.8rem)] !leading-[1.02]">A routine you&apos;ll still be doing in March</h2>
          <ol className="mt-8 grid gap-5 text-xl leading-snug">{["Wash your face. Leave it slightly damp.", "Two drops, pressed in rather than rubbed.", "Wait a minute, then moisturiser and SPF."].map((t, i) => <li key={t} className="grid grid-cols-[3rem_1fr]"><span style={H} className="text-4xl leading-[0.8] text-[#a34b66]">{i + 1}</span>{t}</li>)}</ol>
        </div>
      </section>
      <section className="bg-[#26341c] px-5 py-20 text-[#f3dfe2] md:px-10 md:py-28"><h2 style={H} className="max-w-[16ch] text-[clamp(2.4rem,5vw,5rem)] !leading-[1]">Before you ask</h2>
        <dl className="mt-10 grid gap-8 text-lg md:grid-cols-3">{[["Is it for sensitive skin?", "It's fragrance-free. Patch test for a day first, as you would with anything new."], ["When will I see something?", "Skin feels softer straight away. Give the rest a full bottle, about six weeks."], ["Can I wear it under make-up?", "Yes. It sinks in within a minute and doesn't pill."]].map(([q, a]) => <div key={q}><dt className="text-xl font-bold text-white">{q}</dt><dd className="mt-2">{a}</dd></div>)}</dl></section>
      <section id="buy" className="grid items-center md:grid-cols-2">
        <div className="px-5 py-16 md:px-16"><h2 style={H} className="text-[clamp(2.6rem,5vw,5rem)] !leading-[1]">Two drops. $42.</h2><p className="mt-4 text-xl leading-snug">One bottle lasts about six weeks. Send it back half-used if it isn&apos;t for you.</p><DemoButton label="Buy one bottle" done="Lovely. This one's imaginary." className="mt-7 min-h-14 w-full max-w-sm rounded-sm bg-[#a33e5e] px-8 text-lg font-bold text-white hover:bg-[#26341c]" /></div>
        <Image src="/img/serum-bottle.jpg" alt="Luxe Glow bottle beside a falling drop" width={1600} height={900} sizes="(min-width:768px) 50vw, 100vw" className="h-full min-h-96 w-full object-cover" />
      </section>
    </main>
  );
}
