export const locales = ["fr", "en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
};

export const localeShortNames: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  ar: "ع",
};

export const localeTags: Record<Locale, string> = {
  fr: "fr_FR",
  en: "en_US",
  ar: "ar_TN",
};

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getDirection = (locale: Locale): "ltr" | "rtl" =>
  locale === "ar" ? "rtl" : "ltr";

export const LOCALE_COOKIE = "NEXT_LOCALE";
