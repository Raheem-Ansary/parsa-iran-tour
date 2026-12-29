"use client";
import { usePathname } from "next/navigation";
import { locales, languages, direction, type Locale } from "@/lib/locales";
export default function Languages({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  return (
    <div className="languages">
      {locales.map((l) => (
        <a
          key={l}
          href={pathname.replace(/^\/[^/]+/, "/" + l)}
          onClick={(e) => {
            e.currentTarget.hash = window.location.hash;
          }}
          hrefLang={l}
          lang={l}
          dir={direction(l)}
          aria-current={l === locale ? "page" : undefined}
        >
          {languages[l]}
        </a>
      ))}
    </div>
  );
}
