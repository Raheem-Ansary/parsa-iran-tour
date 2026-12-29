import { content, type Route } from "@/lib/content";
import { InquiryProvider } from "@/components/home/InquiryBar";
import { inquiryFields } from "@/lib/preferences";
import Hero10 from "@/components/home/Hero10";
import {
  Travel,
  TopDestinations,
  Tours,
  Information,
  Contact,
} from "@/components/home/Sections";

export default async function Home({ params }: Route) {
  const props = await content(params);
  const { locale, t } = props;
  const data = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Parsa Iran Tours",
    url: "https://parsairantours.ir/" + locale + "/",
    description: t.intro,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
      />
      <InquiryProvider fields={inquiryFields(t)}>
        <Hero10 locale={locale} hero={t.hero} photos={t.photos} />
        <Travel {...props} />
        <TopDestinations t={t} />
        <Tours {...props} />
        <Information {...props} />
        <Contact {...props} />
      </InquiryProvider>
    </>
  );
}
