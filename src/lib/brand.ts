import logo from "@/assets/logo.webp.asset.json";
import type { Locale } from "./types";

export const LOCALES: Locale[] = ["ka", "en", "ru"];
export const DEFAULT_LOCALE: Locale = "ka";

export const BRAND = {
  name: "MAGNOLIA",
  phoneDisplay: "+995 593 13 81 32",
  phoneHref: "tel:+995593138132",
  whatsappHref: "https://wa.me/995593138132",
  facebookUrl: "https://www.facebook.com/profile.php?id=61576811746828",
  instagramUrl: "https://www.instagram.com/cisi_cisii",
  logoUrl: logo.url,
} as const;

export const LOCALE_LABELS: Record<Locale, string> = { ka: "ქარ", en: "ENG", ru: "РУС" };
export const OG_LOCALE: Record<Locale, string> = { ka: "ka_GE", en: "en_US", ru: "ru_RU" };

export function isLocale(v: string): v is Locale {
  return v === "ka" || v === "en" || v === "ru";
}

export function asLocale(v: string): Locale {
  return isLocale(v) ? v : DEFAULT_LOCALE;
}
