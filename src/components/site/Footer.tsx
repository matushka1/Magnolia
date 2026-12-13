import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone, Truck } from "lucide-react";
import { BRAND } from "@/lib/brand";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const linkCls = "transition-colors hover:text-ivory";
  return (
    <footer className="border-t border-charcoal-light bg-charcoal text-ivory/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <img src={BRAND.logoUrl} alt="MAGNOLIA" width={180} height={60} loading="lazy" className="h-14 w-auto" />
            <p className="max-w-xs text-sm leading-relaxed text-ivory/65">{dict.footer.tagline}</p>
            <div className="inline-flex items-center gap-2 rounded-full border border-champagne/40 px-3.5 py-1.5 text-xs text-champagne-light">
              <Truck className="h-3.5 w-3.5" />
              {dict.footer.deliveryBadge}
            </div>
          </div>
          <div>
            <h3 className="mb-5 text-xs uppercase tracking-luxury text-champagne-light">{dict.footer.navigation}</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/$locale" params={{ locale }} className={linkCls}>{dict.nav.home}</Link></li>
              <li><Link to="/$locale/collection" params={{ locale }} className={linkCls}>{dict.nav.collection}</Link></li>
              <li><Link to="/$locale/about" params={{ locale }} className={linkCls}>{dict.nav.about}</Link></li>
              <li><Link to="/$locale/faq" params={{ locale }} className={linkCls}>{dict.nav.faq}</Link></li>
              <li><Link to="/$locale/contact" params={{ locale }} className={linkCls}>{dict.nav.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-5 text-xs uppercase tracking-luxury text-champagne-light">{dict.footer.categories}</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/$locale/sofas" params={{ locale }} className={linkCls}>{dict.nav.sofas}</Link></li>
              <li><Link to="/$locale/collection" params={{ locale }} className={linkCls}>{dict.nav.collection}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-5 text-xs uppercase tracking-luxury text-champagne-light">{dict.footer.contactTitle}</h3>
            <div className="space-y-3.5 text-sm">
              <a href={BRAND.phoneHref} className="flex items-center gap-2.5 hover:text-champagne-light"><Phone className="h-4 w-4 text-champagne" />{BRAND.phoneDisplay}</a>
              <a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-champagne-light"><MessageCircle className="h-4 w-4 text-champagne" />WhatsApp</a>
              <div className="flex items-center gap-4 pt-2 text-xs uppercase tracking-wider">
                <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="border-b border-champagne/40 pb-0.5 hover:text-champagne-light">Instagram</a>
                <a href={BRAND.facebookUrl} target="_blank" rel="noopener noreferrer" className="border-b border-champagne/40 pb-0.5 hover:text-champagne-light">Facebook</a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-charcoal-light pt-8 text-xs text-ivory/50 sm:flex-row">
          <p>© {new Date().getFullYear()} MAGNOLIA. {dict.footer.rights}</p>
          <div className="flex items-center gap-6">
            <Link to="/$locale/privacy-policy" params={{ locale }} className={linkCls}>{dict.footer.privacy}</Link>
            <Link to="/$locale/terms" params={{ locale }} className={linkCls}>{dict.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
