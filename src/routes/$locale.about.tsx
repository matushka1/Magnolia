import { createFileRoute, Link } from "@tanstack/react-router";
import { asLocale } from "@/lib/brand";
import { homepage } from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$locale/about")({
  head: ({ params }) => {
    const locale = asLocale(params.locale);
    const dict = getDictionary(locale);
    return pageHead({ locale, path: "/about", title: dict.about.title, description: dict.about.lead });
  },
  component: About,
});

function About() {
  const locale = asLocale(Route.useParams().locale);
  const dict = getDictionary(locale);
  return (
    <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-luxury text-champagne-dark">{dict.about.eyebrow}</p>
          <h1 className="font-serif text-5xl leading-tight text-charcoal">{dict.about.title}</h1>
          <p className="text-lg leading-relaxed text-taupe-dark">{dict.about.lead}</p>
          <p className="text-sm leading-relaxed text-taupe-dark">{homepage.storyBody[locale]}</p>
          <Link to="/$locale/collection" params={{ locale }} className="inline-flex rounded-full bg-charcoal px-7 py-3 text-xs font-medium uppercase tracking-editorial text-ivory hover:bg-champagne-dark">{dict.home.exploreCollection}</Link>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-soft">
          <img src={homepage.storyImage} alt={dict.about.title} fetchPriority="high" className="h-full w-full object-cover" />
        </div>
      </div>
      <section className="space-y-10 border-t border-beige-dark/60 pt-12">
        <h2 className="font-serif text-4xl text-charcoal">{dict.about.pillarsTitle}</h2>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {dict.about.pillars.map((p, i) => (
            <div key={i} className="space-y-3 rounded-2xl border border-beige-dark/70 bg-beige/60 p-7">
              <span className="text-xs font-medium text-champagne-dark">0{i + 1}</span>
              <h3 className="font-serif text-2xl text-charcoal">{p.title}</h3>
              <p className="text-sm leading-relaxed text-taupe-dark">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
