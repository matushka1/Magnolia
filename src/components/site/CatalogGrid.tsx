import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProductCard } from "./ProductCard";
import type { Dictionary } from "@/lib/i18n";
import type { Category, Locale, Product } from "@/lib/types";

export function CatalogGrid({ products, categories, locale, dict, fixedCategory }: { products: Product[]; categories: Category[]; locale: Locale; dict: Dictionary; fixedCategory?: string }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const visibleCats = categories.filter((c) => products.some((p) => p.category === c.slug));

  const list = useMemo(() => {
    const active = fixedCategory ?? cat;
    const term = q.toLowerCase().trim();
    return products
      .filter((p) => active === "all" || p.category === active)
      .filter((p) => !term || p.name[locale].toLowerCase().includes(term) || p.description[locale].toLowerCase().includes(term))
      .sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, fixedCategory, cat, q, locale]);

  const pill = (active: boolean) => `rounded-full px-4 py-2 text-xs font-medium transition-colors ${active ? "bg-charcoal text-ivory" : "bg-beige text-taupe-dark hover:text-charcoal"}`;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-beige-dark/60 pb-6 lg:flex-row lg:items-center">
        {!fixedCategory ? (
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setCat("all")} className={pill(cat === "all")}>{dict.catalog.allCategories}</button>
            {visibleCats.map((c) => (
              <button key={c.id} type="button" onClick={() => setCat(c.slug)} className={pill(cat === c.slug)}>{c.name[locale]}</button>
            ))}
          </div>
        ) : <div />}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={dict.catalog.searchPlaceholder} aria-label={dict.catalog.searchPlaceholder} className="w-full rounded-full border border-beige-dark bg-ivory py-2 pl-10 pr-4 text-xs text-charcoal placeholder:text-taupe focus:border-charcoal focus:outline-hidden sm:w-72" />
        </div>
      </div>
      {list.length === 0 ? (
        <div className="space-y-4 rounded-2xl border border-beige-dark/50 bg-beige/50 py-16 text-center">
          <p className="text-sm text-taupe-dark">{dict.catalog.noResults}</p>
          <button type="button" onClick={() => { setCat("all"); setQ(""); }} className="rounded-full bg-charcoal px-5 py-2 text-xs font-medium text-ivory">{dict.catalog.resetFilters}</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProductCard key={p.id} product={p} locale={locale} dict={dict} />)}
        </div>
      )}
    </div>
  );
}
