import { createFileRoute } from "@tanstack/react-router";
import { LOCALES } from "@/lib/brand";
import { products } from "@/lib/catalog";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = ["", "/collection", "/sofas", "/about", "/contact", "/faq", "/privacy-policy", "/terms", ...products.map((p) => `/product/${p.slug}`)];
        const urls = paths
          .map((p) => {
            const alts = LOCALES.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${origin}/${l}${p}"/>`).join("");
            return LOCALES.map((l) => `<url><loc>${origin}/${l}${p}</loc>${alts}<changefreq>weekly</changefreq><priority>${p === "" ? "1.0" : "0.8"}</priority></url>`).join("");
          })
          .join("");
        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
