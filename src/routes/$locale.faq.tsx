import { createFileRoute } from "@tanstack/react-router";
import { asLocale } from "@/lib/brand";
import { getDictionary } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$locale/faq")({
  head: ({ params }) => {
    const locale = asLocale(params.locale);
    const dict = getDictionary(locale);
    return pageHead({
      locale,
      path: "/faq",
      title: dict.faq.title,
      description: dict.faq.subtitle,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: dict.faq.items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
        },
      ],
    });
  },
  component: Faq,
});

function Faq() {
  const locale = asLocale(Route.useParams().locale);
  const dict = getDictionary(locale);
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="space-y-3">
        <h1 className="font-serif text-5xl text-charcoal">{dict.faq.title}</h1>
        <p className="text-taupe-dark">{dict.faq.subtitle}</p>
      </div>
      <div className="space-y-4">
        {dict.faq.items.map((it, i) => (
          <details key={i} open={i === 0} className="group rounded-2xl border border-beige-dark bg-ivory p-6 shadow-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl text-charcoal">
              <span>{it.q}</span>
              <span className="text-lg text-champagne-dark transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-4 text-sm leading-relaxed text-taupe-dark">{it.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
