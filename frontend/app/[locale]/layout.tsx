import type { Metadata } from "next";
import { content, type Route } from "@/lib/content";
import { locales, direction, url } from "@/lib/locales";
import Header10 from "@/components/layout/Header10";
import Footer8 from "@/components/layout/Footer8";
import "bootstrap/dist/css/bootstrap-grid.min.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/vazirmatn";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@/styles/main.scss";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const { locale, t } = await content(params);
  const title = t.hero.title + " | Parsa Iran Tours";
  return {
    title,
    description: t.hero.description,
    metadataBase: new URL("https://parsairantours.ir"),
    robots: { index: false, follow: false },
    alternates: {
      canonical: url(locale),
      languages: Object.fromEntries(locales.map((l) => [l, url(l)])),
    },
    openGraph: {
      title,
      description: t.hero.description,
      url: url(locale),
      images: ["/images/shrine.webp"],
    },
  };
}
export default async function Layout({
  children,
  params,
}: Route & { children: React.ReactNode }) {
  const { locale, t } = await content(params);
  return (
    <html lang={locale} dir={direction(locale)}>
      <body>
        <a className="skip" href="#main">
          {t.nav.skip}
        </a>
        <Header10
          locale={locale}
          nav={t.nav}
          individual={t.types.private.title}
          group={t.types.group.title}
        />
        <main id="main">{children}</main>
        <Footer8 t={t} locale={locale} />
      </body>
    </html>
  );
}
