import Link from "next/link";
import { Header } from "@/components/header";
import { industries } from "@/lib/industries";
import { nav, site } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="btn btn-ink fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <footer className="on-dark bg-ink py-14 text-white">
        <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1fr]">
          <div>
            <p className="font-display text-7xl font-bold leading-[0.8]">LTP</p>
            <p className="mt-4 max-w-[26rem] leading-snug">UGC videos and social media management for businesses that need customers, not just posts.</p>
          </div>
          <ul className="grid content-start gap-2 font-semibold">
            {[...nav, { href: "/contact", label: "Contact" }].map((n) => <li key={n.href}><Link href={n.href} className="hover:underline">{n.label}</Link></li>)}
          </ul>
          <div><p className="font-bold text-amber">Who we help</p><ul className="mt-2 grid content-start gap-2 font-semibold">{industries.map((i) => <li key={i.slug}><Link href={`/social-media-management/${i.slug}`} className="hover:underline">{i.name}</Link></li>)}<li><Link href="/free-social-media-audit" className="hover:underline">Free social media audit</Link></li></ul></div>
          <ul className="grid content-start gap-2 font-semibold">
            <li><a href={`mailto:${site.email}`} className="break-all underline underline-offset-4">{site.email}</a></li>
            <li><Link href="/about#hiring" className="underline underline-offset-4">Hiring? Start here</Link></li>
            <li><a href={site.linkedin} className="underline underline-offset-4">LinkedIn</a></li>
            <li className="mt-6 font-normal">© 2019–{new Date().getFullYear()} LTP Media Agency</li>
          </ul>
        </div>
      </footer>
    </>
  );
}
