import { SEO_COPY } from "@/lib/seo-content";
import type { Locale } from "@/lib/types";

export function SeoBlock({ page, locale }: { page: keyof typeof SEO_COPY; locale: Locale }) {
  const b = SEO_COPY[page][locale];
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="font-serif text-2xl text-charcoal sm:text-3xl">{b.heading}</h2>
      {b.paragraphs.map((p, i) => (
        <p key={i} className="mt-4 text-sm leading-relaxed text-taupe-dark sm:text-base">{p}</p>
      ))}
    </section>
  );
}
