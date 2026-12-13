import { CatalogGrid } from "./CatalogGrid";
import { SeoBlock } from "./SeoBlock";
import { categories, products } from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function CategoryPage({ locale, slug }: { locale: Locale; slug?: "sofas" }) {
  const dict = getDictionary(locale);
  const cat = categories.find((c) => c.slug === slug);
  return (
    <>
      <div className="border-b border-beige-dark/60 bg-beige/60">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-xs uppercase tracking-luxury text-champagne-dark">MAGNOLIA</p>
          <h1 className="font-serif text-5xl text-charcoal sm:text-6xl">{cat?.name[locale] ?? dict.catalog.collectionTitle}</h1>
          <p className="max-w-2xl text-taupe-dark">{cat?.description[locale] ?? dict.catalog.collectionSubtitle}</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <CatalogGrid products={products} categories={categories} locale={locale} dict={dict} {...(slug ? { fixedCategory: slug } : {})} />
      </div>
      <SeoBlock page={slug ?? "collection"} locale={locale} />
    </>
  );
}

export function categoryHead(locale: Locale, slug?: "sofas") {
  const dict = getDictionary(locale);
  const cat = categories.find((c) => c.slug === slug);
  const items = products.filter((p) => !slug || p.category === slug);
  return {
    title: cat?.name[locale] ?? dict.catalog.collectionTitle,
    description: cat?.description[locale] ?? dict.catalog.collectionSubtitle,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `/${locale}/product/${p.slug}`, name: p.name[locale] })),
      },
    ],
  };
}
