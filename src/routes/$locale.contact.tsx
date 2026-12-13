import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { MessageCircle, Phone, Truck } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { BRAND, asLocale } from "@/lib/brand";
import { homepage, products } from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$locale/contact")({
  validateSearch: z.object({ product: z.string().optional() }),
  head: ({ params }) => {
    const locale = asLocale(params.locale);
    const dict = getDictionary(locale);
    return pageHead({ locale, path: "/contact", title: dict.contact.title, description: dict.contact.subtitle });
  },
  component: ContactPage,
});

function ContactPage() {
  const locale = asLocale(Route.useParams().locale);
  const { product } = Route.useSearch();
  const dict = getDictionary(locale);
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-luxury text-champagne-dark">{dict.contact.eyebrow}</p>
        <h1 className="font-serif text-5xl text-charcoal sm:text-6xl">{dict.contact.title}</h1>
        <p className="text-taupe-dark">{dict.contact.subtitle}</p>
      </div>
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm locale={locale} dict={dict} products={products} {...(product ? { defaultProductSlug: product } : {})} />
        </div>
        <aside className="space-y-6 rounded-3xl bg-charcoal p-8 text-ivory lg:col-span-5">
          <h2 className="font-serif text-3xl">{dict.contact.directTitle}</h2>
          <div className="space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-champagne" />
              <div>
                <p className="text-xs text-ivory/60">{dict.contact.phoneTitle}</p>
                <a href={BRAND.phoneHref} className="font-medium hover:text-champagne-light">{BRAND.phoneDisplay}</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-1 h-4 w-4 shrink-0 text-champagne" />
              <div>
                <p className="text-xs text-ivory/60">{dict.contact.whatsappTitle}</p>
                <a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-medium underline decoration-champagne underline-offset-4">{dict.contact.whatsappAction}</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Truck className="mt-1 h-4 w-4 shrink-0 text-champagne" />
              <div className="space-y-1">
                <p className="text-xs text-ivory/60">{dict.contact.deliveryTitle}</p>
                <p className="text-xs">{homepage.deliveryTbilisi[locale]}</p>
                <p className="text-xs text-ivory/70">{homepage.deliveryRegions[locale]}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 border-t border-charcoal-light pt-5">
            <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ivory/30 px-4 py-2 text-xs hover:bg-ivory hover:text-charcoal">Instagram</a>
            <a href={BRAND.facebookUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ivory/30 px-4 py-2 text-xs hover:bg-ivory hover:text-charcoal">Facebook</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
