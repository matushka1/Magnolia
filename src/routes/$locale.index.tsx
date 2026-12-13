import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, MapPin, MessageCircle, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { SeoBlock } from "@/components/site/SeoBlock";
import { BRAND, asLocale } from "@/lib/brand";
import { categories, homepage, products } from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$locale/")({
  head: ({ params }) => {
    const locale = asLocale(params.locale);
    const dict = getDictionary(locale);
    return pageHead({
      locale,
      path: "/",
      title: dict.meta.defaultTitle,
      description: dict.meta.defaultDescription,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "FurnitureStore",
          name: BRAND.name,
          telephone: BRAND.phoneDisplay,
          priceRange: "$$",
          address: { "@type": "PostalAddress", addressLocality: "Tbilisi", addressCountry: "GE" },
          areaServed: { "@type": "Country", name: "Georgia" },
          sameAs: [BRAND.facebookUrl, BRAND.instagramUrl],
        },
      ],
    });
  },
  component: Home,
});

const whyIcons = [Sparkles, Check, Truck, ShieldCheck];

function Home() {
  const locale = asLocale(Route.useParams().locale);
  const dict = getDictionary(locale);
  const featured = products.filter((p) => p.bestseller).slice(0, 3);
  const cats = categories.filter((c) => products.some((p) => p.category === c.slug));

  return (
    <>
      <section className="relative flex min-h-[86vh] items-end overflow-hidden bg-charcoal">
        <img src={homepage.heroImage} alt={homepage.heroTitle[locale]} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/40 to-charcoal/10" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 sm:pb-28 lg:px-8">
          <div className="animate-fade-up max-w-2xl space-y-6">
            <p className="text-[11px] uppercase tracking-luxury text-champagne-light sm:text-xs">{homepage.heroEyebrow[locale]}</p>
            <h1 className="font-serif text-5xl font-medium leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">{homepage.heroTitle[locale]}</h1>
            <p className="max-w-xl text-base leading-relaxed text-ivory/85">{homepage.heroSubtitle[locale]}</p>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <Link to="/$locale/collection" params={{ locale }} className="inline-flex items-center justify-center gap-2.5 rounded-full bg-champagne px-8 py-4 text-sm font-medium text-charcoal transition-colors hover:bg-champagne-light">
                {dict.home.exploreCollection}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ivory/50 px-8 py-4 text-sm font-medium text-ivory backdrop-blur-sm transition-colors hover:bg-ivory/10">
                <MessageCircle className="h-4 w-4" />
                {dict.home.consultUs}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-beige-dark/60 bg-beige">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {dict.home.whyItems.map((item, i) => {
            const Icon = whyIcons[i % whyIcons.length] ?? Sparkles;
            return (
              <div key={i} className="flex items-center gap-3">
                <Icon className="h-5 w-5 shrink-0 text-champagne-dark" />
                <span className="text-xs font-medium text-charcoal sm:text-sm">{item.title}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-luxury text-champagne-dark">MAGNOLIA</p>
            <h2 className="font-serif text-4xl text-charcoal sm:text-5xl">{dict.home.featuredTitle}</h2>
            <p className="text-sm text-taupe-dark">{dict.home.featuredSubtitle}</p>
          </div>
        </div>
        <div className={`grid grid-cols-1 gap-6 ${cats.length === 1 ? "md:grid-cols-1" : "md:grid-cols-2"}`}>
          {cats.map((c) => (
            <Link key={c.id} to="/$locale/sofas" params={{ locale }} className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-beige">
              <img src={c.image} alt={c.name[locale]} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 space-y-2 p-8 text-ivory">
                <h3 className="font-serif text-3xl sm:text-4xl">{c.name[locale]}</h3>
                <p className="max-w-md text-sm text-ivory/80">{c.cardDescription?.[locale] ?? c.description[locale]}</p>
                <span className="inline-flex items-center gap-2 pt-2 text-xs uppercase tracking-editorial text-champagne-light">
                  {dict.home.viewAll} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-beige-dark/60 bg-beige/70 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <h2 className="font-serif text-4xl text-charcoal sm:text-5xl">{dict.home.bestsellersTitle}</h2>
              <p className="text-sm text-taupe-dark">{dict.home.bestsellersSubtitle}</p>
            </div>
            <Link to="/$locale/collection" params={{ locale }} className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-editorial text-charcoal hover:text-champagne-dark">
              {dict.home.viewAll} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <ProductCard key={p.id} product={p} locale={locale} dict={dict} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-soft">
            <img src={homepage.storyImage} alt={homepage.storyTitle[locale]} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-luxury text-champagne-dark">{homepage.storyEyebrow[locale]}</p>
            <h2 className="font-serif text-4xl leading-tight text-charcoal lg:text-5xl">{homepage.storyTitle[locale]}</h2>
            <p className="leading-relaxed text-taupe-dark">{homepage.storyBody[locale]}</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {dict.home.whyItems.map((item, i) => (
                <div key={i} className="rounded-2xl border border-beige-dark/70 bg-beige/50 p-5">
                  <h3 className="font-serif text-lg text-charcoal">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-taupe-dark">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-ivory">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="space-y-4">
            <h2 className="font-serif text-4xl">{dict.home.deliveryTitle}</h2>
            <p className="text-sm text-ivory/70">{dict.home.deliverySubtitle}</p>
            <Link to="/$locale/contact" params={{ locale }} className="inline-flex items-center gap-2 rounded-full bg-champagne px-7 py-3.5 text-sm font-medium text-charcoal hover:bg-champagne-light">
              {dict.contact.submitButton} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-champagne/40 p-6">
              <p className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-champagne-light"><Truck className="h-4 w-4" />{dict.home.tbilisiBadge}</p>
              <p className="text-sm text-ivory/80">{homepage.deliveryTbilisi[locale]}</p>
            </div>
            <div className="rounded-2xl border border-charcoal-light p-6">
              <p className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-champagne-light"><MapPin className="h-4 w-4" />{dict.home.regionsBadge}</p>
              <p className="text-sm text-ivory/70">{homepage.deliveryRegions[locale]}</p>
            </div>
          </div>
        </div>
      </section>

      <SeoBlock page="home" locale={locale} />

      <section className="border-t border-beige-dark/60 bg-beige/60 py-20 text-center">
        <div className="mx-auto max-w-2xl space-y-5 px-4">
          <h2 className="font-serif text-4xl text-charcoal">{dict.home.socialTitle}</h2>
          <p className="text-sm leading-relaxed text-taupe-dark">{dict.home.socialSubtitle}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-charcoal px-7 py-3 text-xs font-medium uppercase tracking-editorial text-ivory hover:bg-charcoal-light">{dict.home.followInstagram}</a>
            <a href={BRAND.facebookUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-charcoal px-7 py-3 text-xs font-medium uppercase tracking-editorial text-charcoal hover:bg-charcoal hover:text-ivory">{dict.home.followFacebook}</a>
          </div>
        </div>
      </section>
    </>
  );
}
