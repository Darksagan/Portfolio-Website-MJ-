import type { faqs } from "@/lib/services";
export function Faq({ items }: { items: typeof faqs }) {
  return (
    <div>
      {items.map((f) => (
        <details key={f.q} className="group border-b-2 border-current/25 py-5" name="faq">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-bold leading-snug [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden className="font-display text-4xl leading-none transition-transform group-open:rotate-45">+</span></summary>
          <p className="mt-3 max-w-[40rem]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
