import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MessageCircle, Phone, Ruler, Truck } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { BRAND, asLocale } from "@/lib/brand";
import { productBySlug, products } from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$locale/product/$slug")({
  loader: ({ params }) => {
    const product = productBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params, loaderData }) => {
    const locale = asLocale(params.locale);
    const dict = getDictionary(locale);
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "MAGNOLIA" }, { name: "robots", content: "noindex" }] };
    const url = `/${locale}/product/${p.slug}`;
    return pageHead({
      locale,
      path: `/product/${p.slug}`,
      title: p.name[locale],
      description: p.description[locale],
      type: "product",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name[locale],
          description: p.description[locale],
          brand: { "@type": "Brand", name: BRAND.name },
          category: p.category,
          color: p.colors.map((c) => c.name[locale]).join(", "),
          material: p.fabrics.map((f) => f[locale]).join(", "),
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: dict.product.breadcrumbsHome, item: `/${locale}` },
            { "@type": "ListItem", position: 2, name: dict.product.breadcrumbsCollection, item: `/${locale}/collection` },
            { "@type": "ListItem", position: 3, name: p.name[locale], item: url },
          ],
        },
      ],
    });
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-32 text-center">
      <h1 className="font-serif text-4xl text-charcoal">404</h1>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-32 text-center text-taupe-dark">Error</div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const locale = asLocale(Route.useParams().locale);
  const dict = getDictionary(locale);
  const [active, setActive] = useState(0);
  const name = product.name[locale];
  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-taupe">
        <Link to="/$locale" params={{ locale }} className="hover:text-charcoal">{dict.product.breadcrumbsHome}</Link>
        <span>/</span>
        <Link to="/$locale/collection" params={{ locale }} className="hover:text-charcoal">{dict.product.breadcrumbsCollection}</Link>
        <span>/</span>
        <span className="truncate text-charcoal">{name}</span>
      </nav>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-4 lg:col-span-7">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-beige shadow-soft">
            <img src={product.images[active] ?? product.images[0]} alt={name} fetchPriority="high" className="h-full w-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-5 gap-3">
              {product.images.map((src, i) => (
                <button key={i} type="button" onClick={() => setActive(i)} className={`aspect-[4/3] overflow-hidden rounded-xl border ${i === active ? "border-charcoal" : "border-beige-dark opacity-75"}`}>
                  <img src={src} alt={`${name} — ${i + 1}`} loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6 lg:sticky lg:top-32 lg:col-span-5">
          <span className="inline-block rounded-full border border-beige-dark bg-beige px-3 py-1 text-[11px] font-medium text-charcoal">{dict.catalog.availability[product.availability]}</span>
          <h1 className="font-serif text-4xl leading-tight text-charcoal sm:text-5xl">{name}</h1>
          <p className="leading-relaxed text-taupe-dark">{product.description[locale]}</p>

          <div className="space-y-4 rounded-2xl border border-beige-dark bg-beige/50 p-5">
            <div className="flex items-start justify-between gap-4 text-sm">
              <span className="inline-flex items-center gap-2 text-taupe-dark"><Ruler className="h-4 w-4 text-champagne-dark" />{dict.product.dimensions}</span>
              <span className="text-right font-medium text-charcoal">{product.dimensions}</span>
            </div>
            {product.fabrics.length > 0 && (
              <div className="space-y-2 border-t border-beige-dark/60 pt-3">
                <p className="text-xs uppercase tracking-wider text-taupe">{dict.product.fabrics}</p>
                <div className="flex flex-wrap gap-2">
                  {product.fabrics.map((f, i) => <span key={i} className="rounded-full border border-beige-dark bg-ivory px-3 py-1 text-xs text-charcoal">{f[locale]}</span>)}
                </div>
              </div>
            )}
            {product.colors.length > 0 && (
              <div className="space-y-2 border-t border-beige-dark/60 pt-3">
                <p className="text-xs uppercase tracking-wider text-taupe">{dict.product.colors}</p>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((c, i) => (
                    <span key={i} className="inline-flex items-center gap-2 text-xs text-charcoal">
                      <span className="h-4 w-4 rounded-full border border-charcoal/20" style={{ backgroundColor: c.hex }} />
                      {c.name[locale]}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <p className="flex items-center gap-2.5 text-xs text-taupe-dark"><Truck className="h-4 w-4 shrink-0 text-champagne-dark" />{dict.product.deliveryInfo}</p>

          <div className="space-y-3 pt-2">
            <Link to="/$locale/contact" params={{ locale }} search={{ product: product.slug }} className="inline-flex w-full items-center justify-center rounded-full bg-charcoal px-6 py-4 text-sm font-medium text-ivory hover:bg-champagne-dark">
              {dict.product.inquireButton}
            </Link>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a href={`${BRAND.whatsappHref}?text=${encodeURIComponent(name)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/25 bg-beige px-5 py-3 text-xs font-medium text-charcoal hover:bg-beige-warm">
                <MessageCircle className="h-4 w-4 text-champagne-dark" />{dict.product.whatsappButton}
              </a>
              <a href={BRAND.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/25 px-5 py-3 text-xs font-medium text-charcoal hover:bg-beige">
                <Phone className="h-4 w-4 text-champagne-dark" />{BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="space-y-8 border-t border-beige-dark/60 pt-12">
          <h2 className="font-serif text-4xl text-charcoal">{dict.product.relatedTitle}</h2>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <ProductCard key={p.id} product={p} locale={locale} dict={dict} />)}
          </div>
        </section>
      )}
    </div>
  );
}
