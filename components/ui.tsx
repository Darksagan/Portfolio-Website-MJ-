import Link from "next/link";
import Image from "next/image";
import { Film } from "./film";
import { sites, type Ad } from "@/lib/work";

export function SampleTag({ children = "Sample, not a real client" }: { children?: React.ReactNode }) {
  return <span className="inline-block rounded bg-rust px-2 py-0.5 text-sm font-bold text-white">{children}</span>;
}

export function PageHead({ title, children, img, pos = "50% 50%" }: { title: string; children?: React.ReactNode; img: string; pos?: string }) {
  return (
    <header className="on-dark relative isolate flex min-h-[78svh] items-end overflow-hidden bg-ink pb-14 pt-36 text-bone md:pb-20">
      <Image src={img} alt="" fill preload sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: pos }} />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/35 to-ink/50" />
      <div className="wrap">
        <h1 className="t-page max-w-[14ch]">{title}</h1>
        {children && <div className="lede mt-7 max-w-[40rem]">{children}</div>}
      </div>
    </header>
  );
}

/** Closing shot. The camera keeps moving while you decide. */
export function CallToAction({ title = "See what your page is costing you.", body = "Send us your social accounts and your website. We'll go through all of it and tell you what's wrong and what to fix first. Free, and yours to keep." }) {
  return (
    <Film dock={false} chapters={[{ id: "start", name: "Start", video: "dusk", screens: 1.7, children: (
      <div className="shade max-w-[52rem]">
        <h2 className="t-page">{title}</h2>
        <p className="lede mt-6 max-w-[34rem]">{body}</p>
        <Link href="/free-social-media-audit" className="btn btn-amber mt-8">Get my free audit</Link>
      </div>
    ) }]} />
  );
}

export function AdCard({ ad, large, wide }: { ad: Ad; large?: boolean; wide?: boolean }) {
  return (
    <Link href={`/work/${ad.slug}`} className="group block">
      <div className={`relative overflow-hidden rounded-xl bg-ink ${wide ? "aspect-video md:aspect-[21/9]" : large ? "aspect-[16/10]" : "aspect-video"}`}>
        <Image src={ad.poster} alt="" fill sizes={wide ? "100vw" : large ? "(min-width:768px) 60vw, 100vw" : "(min-width:768px) 40vw, 100vw"} className="object-cover transition-transform duration-500 ease-punch group-hover:scale-[1.06]" />
        <span className="absolute bottom-3 left-3 rounded bg-white px-2 py-0.5 text-sm font-bold">{ad.seconds}s {ad.seconds < 10 ? "spot" : "film"}</span>
      </div>
      <h3 className="t-2 mt-4">{ad.title}</h3>
      <p className="mt-2 max-w-[38rem] leading-snug"><strong>{ad.brand}.</strong> {ad.summary}</p>
    </Link>
  );
}

export function SiteCard({ site }: { site: (typeof sites)[number] }) {
  return (
    <a href={`/concepts/${site.slug}`} className="group block">
      <div className="relative">
        <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-stone">
          <Image src={site.img} alt={`${site.name} ${site.kind.toLowerCase()} on desktop`} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover object-top" />
        </div>
        <div className="absolute -bottom-5 right-5 aspect-[9/18] w-[22%] overflow-hidden rounded-xl ring-4 ring-ink transition-transform duration-300 ease-punch group-hover:-translate-y-2">
          <Image src={site.mobile} alt={`${site.name} on a phone`} fill sizes="120px" className="object-cover object-top" />
        </div>
      </div>
      <h3 className="t-3 mt-10">{site.name}, {site.kind.toLowerCase()}</h3>
      <p className="mt-2 max-w-[34rem] leading-snug">{site.why}</p>
      <span className="link mt-3 inline-block">Open the live page</span>
    </a>
  );
}
