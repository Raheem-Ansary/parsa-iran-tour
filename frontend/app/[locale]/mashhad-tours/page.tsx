import { content, type Route } from "@/lib/content";
import { locales, url } from "@/lib/locales";
import { Travel, Tours } from "@/components/home/Sections";
export async function generateMetadata({ params }: Route) {
  const { locale, t } = await content(params);
  return {
    title: t.nav.tours + " | Parsa Iran Tours",
    description: t.origin,
    openGraph: {
      title: t.nav.tours,
      url: url(locale, "tours"),
      description: t.origin,
    },
    alternates: {
      canonical: url(locale, "tours"),
      languages: Object.fromEntries(locales.map((l) => [l, url(l, "tours")])),
    },
  };
}
export default async function TourPreview({ params }: Route) {
  const props = await content(params);
  return (
    <>
      <Travel {...props} detail />
      <Tours {...props} detail />
    </>
  );
}
