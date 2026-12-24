import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallToAction, PageHead } from "@/components/ui";
import { JsonLd } from "@/lib/ld";
import { site } from "@/lib/site";
import { articles } from "@/lib/lore";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
type Props = { params: Promise<{ slug: string }> };
const find = async (p: Props["params"]) => { const { slug } = await p; return articles.find((a) => a.slug === slug); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await find(params);
  return a ? { title: a.title, description: a.summary, alternates: { canonical: `/lore/${a.slug}` }, openGraph: { type: "article", images: [a.img] } } : {};
}

export default async function ArticlePage({ params }: Props) {
  const a = await find(params);
  if (!a) notFound();
  const next = articles[(articles.indexOf(a) + 1) % articles.length];
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, image: `${site.url}${a.img}`, datePublished: a.date, author: { "@type": "Person", name: "Marcus Johnson", url: `${site.url}/about` }, publisher: { "@type": "Organization", name: site.name, url: site.url }, mainEntityOfPage: `${site.url}/lore/${a.slug}` }} />
      <PageHead title={a.title} img={a.img}><p>{a.summary}</p></PageHead>
      <article className="pb-24 md:pb-32">
        <div className="prose-ltp lede wrap mt-14 !max-w-[42rem]">
          {a.body.map((b, i) => b.h ? <h2 key={i}>{b.h}</h2> : b.list ? <ul key={i}>{b.list.map((l) => <li key={l}>{l}</li>)}</ul> : b.links ? <ul key={i}>{b.links.map(([t, u]) => <li key={u}><a href={u} className="link">{t}</a></li>)}</ul> : <p key={i}>{b.p}</p>)}
          <p className="border-t-4 border-ink pt-6"><Link className="link" href={`/lore/${next.slug}`}>Next: {next.title}</Link></p>
        </div>
      </article>
      <CallToAction />
    </>
  );
}
