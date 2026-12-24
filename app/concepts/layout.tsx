import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { robots: { index: false } };
export default function ConceptLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <aside aria-label="About this page" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 bg-black px-5 py-2.5 text-base leading-tight text-white">
        <span>Concept page by LTP. Nothing here is for sale.</span><Link href="/work#websites" className="font-bold underline underline-offset-4">Back to our work</Link>
      </aside>
      {children}
    </>
  );
}
