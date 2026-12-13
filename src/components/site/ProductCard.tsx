import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Ruler } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, Product } from "@/lib/types";

export function ProductCard({ product, locale, dict }: { product: Product; locale: Locale; dict: Dictionary }) {
  const name = product.name[locale];
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-beige-dark/60 bg-ivory shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
      <Link to="/$locale/product/$slug" params={{ locale, slug: product.slug }} className="relative aspect-[4/3] w-full overflow-hidden bg-beige">
        <img src={product.images[0]} alt={name} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
        <span className="absolute left-3.5 top-3.5 rounded-full border border-beige-dark bg-ivory/95 px-3 py-1 text-[11px] font-medium text-charcoal backdrop-blur-sm">
          {dict.catalog.availability[product.availability]}
        </span>
      </Link>
      <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="space-y-2">
          <Link to="/$locale/product/$slug" params={{ locale, slug: product.slug }}>
            <h3 className="font-serif text-xl leading-snug text-charcoal transition-colors group-hover:text-champagne-dark sm:text-2xl">{name}</h3>
          </Link>
          <p className="line-clamp-2 text-xs leading-relaxed text-taupe-dark sm:text-sm">{product.description[locale]}</p>
        </div>
        <div className="space-y-3 border-t border-beige-warm pt-4">
          <div className="flex items-center justify-between gap-2 text-xs text-taupe-dark">
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <Ruler className="h-3.5 w-3.5 shrink-0 text-champagne-dark" />
              <span className="truncate">{product.dimensions}</span>
            </span>
            <div className="flex shrink-0 items-center gap-1.5" aria-label="Colors">
              {product.colors.slice(0, 4).map((c, i) => (
                <span key={i} title={c.name[locale]} className="h-3.5 w-3.5 rounded-full border border-charcoal/20" style={{ backgroundColor: c.hex }} />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-3">
            <Link to="/$locale/contact" params={{ locale }} search={{ product: product.slug }} className="text-sm font-medium text-champagne-dark hover:text-charcoal">
              {dict.catalog.inquireNow}
            </Link>
            <Link to="/$locale/product/$slug" params={{ locale, slug: product.slug }} className="inline-flex items-center gap-1 text-xs font-medium text-charcoal hover:text-champagne-dark">
              {dict.catalog.viewDetails}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
