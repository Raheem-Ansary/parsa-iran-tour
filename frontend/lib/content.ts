import type { slides } from "./slides";
import { notFound } from "next/navigation";
import { locales, type Locale } from "./locales";
import en from "@/messages/en.json";
import fa from "@/messages/fa.json";
import ar from "@/messages/ar.json";
import fr from "@/messages/fr.json";

export const methods = ["road", "air", "rail"] as const;
export const attractions = ["tus", "ney", "shandiz"] as const;
export const categories = ["private", "group"] as const;

export type Card = { title: string; description: string; alt: string };
export type ActionCard = Card & { action: string };
export type Content = typeof en & {
  travel: Record<(typeof methods)[number], ActionCard>;
  visits: Record<(typeof attractions)[number], Card>;
  types: Record<(typeof categories)[number], ActionCard>;
  photos: Record<(typeof slides)[number], string>;
};
// Development fixtures. Replace this loader with the published CMS response.
const fixtures: Record<Locale, Content> = { en, fa, ar, fr };
export type Route = { params: Promise<{ locale: string }> };
export async function content(params: Route["params"]) {
  const { locale } = await params;
  const lang = locales.find((l) => l === locale);
  if (!lang) notFound();
  return { locale: lang, t: fixtures[lang] };
}
export type LocalProps = { locale: Locale; t: Content };
export const contacts: {
  whatsapp?: string;
  telegram?: string;
  bale?: string;
  instagram?: string;
  linkedin?: string;
  email?: string;
  phone?: string;
  address?: string;
} = {};
