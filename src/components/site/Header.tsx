import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { BRAND, LOCALES, LOCALE_LABELS } from "@/lib/brand";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

type NavTo = "/$locale" | "/$locale/collection" | "/$locale/sofas" | "/$locale/about" | "/$locale/contact" | "/$locale/faq";

export function Header({ locale, dict, announcement }: { locale: Locale; dict: Dictionary; announcement: string }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const links: { to: NavTo; label: string }[] = [
    { to: "/$locale", label: dict.nav.home },
    { to: "/$locale/collection", label: dict.nav.collection },
    { to: "/$locale/sofas", label: dict.nav.sofas },
    { to: "/$locale/about", label: dict.nav.about },
    { to: "/$locale/contact", label: dict.nav.contact },
  ];

  const switchPath = (l: Locale) => {
    const seg = pathname.split("/");
    seg[1] = l;
    return seg.join("/") || `/${l}`;
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="bg-champagne-dark px-4 py-2 text-center text-[11px] tracking-wide text-ivory sm:text-xs">
        <p className="mx-auto max-w-7xl truncate">{announcement}</p>
      </div>
      <div className="border-b border-charcoal-light bg-charcoal/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/$locale" params={{ locale }} className="shrink-0" aria-label="MAGNOLIA">
            <img src={BRAND.logoUrl} alt="MAGNOLIA — Premium Soft Furniture" width={180} height={60} className="h-12 w-auto object-contain sm:h-14" fetchPriority="high" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                params={{ locale }}
                activeOptions={{ exact: true }}
                className="whitespace-nowrap text-[13px] tracking-wide text-ivory/70 transition-colors hover:text-ivory"
                activeProps={{ className: "text-ivory underline decoration-champagne underline-offset-8" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-0.5 rounded-full border border-charcoal-light p-0.5 text-[11px] font-medium tracking-wider" role="group" aria-label="Language">
              {LOCALES.map((l) => (
                <a
                  key={l}
                  href={switchPath(l)}
                  hrefLang={l}
                  aria-current={l === locale ? "true" : undefined}
                  className={`rounded-full px-2.5 py-1 transition-colors ${l === locale ? "bg-champagne text-charcoal" : "text-ivory/60 hover:text-ivory"}`}
                >
                  {LOCALE_LABELS[l]}
                </a>
              ))}
            </div>
            <a href={BRAND.phoneHref} className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-champagne px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-champagne-light md:inline-flex">
              <Phone className="h-3.5 w-3.5" />
              {BRAND.phoneDisplay}
            </a>
            <button type="button" onClick={() => setOpen((v) => !v)} className="rounded-lg p-2 text-ivory lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="animate-fade-up border-b border-beige-dark bg-ivory shadow-soft lg:hidden">
          <nav className="flex flex-col gap-1 px-6 py-6" aria-label="Mobile navigation">
            {[...links, { to: "/$locale/faq" as NavTo, label: dict.nav.faq }].map((l) => (
              <Link key={l.to} to={l.to} params={{ locale }} onClick={() => setOpen(false)} className="border-b border-beige-warm py-3 text-base text-taupe-dark">
                {l.label}
              </Link>
            ))}
            <a href={BRAND.phoneHref} className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-medium text-ivory">
              <Phone className="h-4 w-4" />
              {BRAND.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
