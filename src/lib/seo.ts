import { LOCALES, OG_LOCALE, BRAND } from "./brand";
import type { Locale } from "./types";

/** Builds per-page head tags: title, description, OG/Twitter, canonical and hreflang alternates. */
export function pageHead({
  locale,
  path,
  title,
  description,
  type = "website",
  jsonLd = [],
  image,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: string;
  jsonLd?: object[];
  image?: string;
}) {
  const suffix = path === "/" ? "" : path;
  const url = `/${locale}${suffix}`;
  const fullTitle = title.includes(BRAND.name) ? title : `${title} | ${BRAND.name}`;
  const meta: Array<Record<string, string>> = [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:locale", content: OG_LOCALE[locale] },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
  ];
  if (image) {
    meta.push({ property: "og:image", content: image }, { name: "twitter:image", content: image });
  }
  return {
    meta,
    links: [
      { rel: "canonical", href: url },
      ...LOCALES.map((l) => ({ rel: "alternate", hrefLang: l, href: `/${l}${suffix}` })),
      { rel: "alternate", hrefLang: "x-default", href: `/ka${suffix}` },
    ],
    scripts: jsonLd.map((d) => ({ type: "application/ld+json", children: JSON.stringify(d) })),
  };
}
