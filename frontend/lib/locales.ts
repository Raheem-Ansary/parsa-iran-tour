export const locales = ["en", "fa", "ar", "fr"] as const;
export type Locale = (typeof locales)[number];
export const languages: Record<Locale, string> = {
  en: "English",
  fa: "فارسی",
  ar: "العربية",
  fr: "Français",
};
export const direction = (locale: Locale) =>
  locale === "fa" || locale === "ar" ? "rtl" : "ltr";
export const paths = {
  home: "",
  tours: "mashhad-tours/",
  private: "mashhad-tours/private/",
  group: "mashhad-tours/group/",
  visa: "iran-visa/",
  partner: "partnerships/",
  about: "about/",
  contact: "contact/",
  privacy: "privacy/",
} as const;
export const url = (locale: Locale, page: keyof typeof paths = "home") =>
  "/" + locale + "/" + paths[page];
