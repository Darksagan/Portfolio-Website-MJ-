import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-dvh content-center bg-amber py-20"><div className="wrap">
      <h1 className="t-page">Skipped.</h1><p className="lede mt-6 max-w-[34rem]">There&apos;s no page at this address. The work is still where we left it.</p>
      <div className="mt-8 flex gap-3"><Link href="/work" className="btn btn-ink">See the work</Link><Link href="/" className="btn btn-line">Go home</Link></div>
    </div></main>
  );
}
