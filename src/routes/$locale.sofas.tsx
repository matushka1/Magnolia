import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage, categoryHead } from "@/components/site/CategoryPage";
import { asLocale } from "@/lib/brand";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$locale/sofas")({
  head: ({ params }) => {
    const locale = asLocale(params.locale);
    return pageHead({ locale, path: "/sofas", ...categoryHead(locale, "sofas") });
  },
  component: Page,
});

function Page() {
  const locale = asLocale(Route.useParams().locale);
  return <CategoryPage locale={locale} slug="sofas" />;
}
