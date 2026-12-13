import { createFileRoute } from "@tanstack/react-router";
import { asLocale } from "@/lib/brand";
import { getDictionary } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$locale/privacy-policy")({
  head: ({ params }) => {
    const locale = asLocale(params.locale);
    const dict = getDictionary(locale);
    return pageHead({ locale, path: "/privacy-policy", title: dict.legal.privacyTitle, description: dict.legal.privacySections[0]?.body ?? dict.legal.privacyTitle });
  },
  component: Legal,
});

function Legal() {
  const locale = asLocale(Route.useParams().locale);
  const dict = getDictionary(locale);
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6 lg:py-20">
      <h1 className="font-serif text-5xl text-charcoal">{dict.legal.privacyTitle}</h1>
      <p className="text-xs text-taupe">{dict.legal.privacyUpdated}</p>
      {dict.legal.privacySections.map((s, i) => (
        <section key={i} className="space-y-2">
          <h2 className="font-serif text-2xl text-charcoal">{s.heading}</h2>
          <p className="text-sm leading-relaxed text-taupe-dark">{s.body}</p>
        </section>
      ))}
    </div>
  );
}
