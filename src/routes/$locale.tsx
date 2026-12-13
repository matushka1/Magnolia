import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BRAND, asLocale, isLocale } from "@/lib/brand";
import { getDictionary } from "@/lib/i18n";
import { homepage } from "@/lib/catalog";

export const Route = createFileRoute("/$locale")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.locale)) throw notFound();
  },
  component: LocaleLayout,
});

function LocaleLayout() {
  const locale = asLocale(Route.useParams().locale);
  const dict = getDictionary(locale);
  return (
    <div lang={locale} className="flex min-h-screen flex-col bg-ivory text-charcoal">
      <Header locale={locale} dict={dict} announcement={homepage.announcement[locale]} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer locale={locale} dict={dict} />
      <a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-charcoal px-4 py-3 text-ivory shadow-soft transition-all hover:-translate-y-0.5 hover:bg-champagne-dark">
        <MessageCircle className="h-5 w-5 text-champagne-light" />
        <span className="hidden text-xs font-medium sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
