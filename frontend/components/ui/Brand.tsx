import Image from "next/image";
import { url, type Locale } from "@/lib/locales";
export function Brand({ locale }: { locale: Locale }) {
  return (
    <a className="header-logo" href={url(locale)}>
      <Image
        src="/images/parsa.png"
        width={145}
        height={66}
        alt="Parsa Iran Tours"
        unoptimized
      />
    </a>
  );
}
