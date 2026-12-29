"use client";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { url, type Locale } from "@/lib/locales";
import type { Content } from "@/lib/content";
import { Brand } from "../ui/Brand";
import Languages from "./Languages";

// Adapted from GoTrip header-10. Share the same navigation list at all widths.
export default function Header10({
  locale,
  nav,
  individual,
  group,
}: {
  locale: Locale;
  nav: Content["nav"];
  individual: string;
  group: string;
}) {
  const [mobile, setMobile] = useState(false);
  const [panel, setPanel] = useState<"tours" | "lang" | null>(null);
  const ref = useRef<HTMLElement>(null);
  function close() {
    setPanel(null);
    setMobile(false);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!ref.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  const home = url(locale);
  const isHome = usePathname().replace(/\/$/, "") === home.slice(0, -1);
  return (
    <header
      ref={ref}
      className="header"
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (panel) {
            document.getElementById(panel + "-toggle")?.focus();
            setPanel(null);
          } else if (mobile) {
            document.getElementById("menu-toggle")?.focus();
            close();
          }
        }
      }}
    >
      <div className="header__container container-1500">
        <Brand locale={locale} />
        <button
          id="menu-toggle"
          className="menu-toggle"
          aria-label={nav.menu}
          aria-controls="navigation"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setPanel(null);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          className={"header-menu " + (mobile ? "open" : "")}
          aria-label={nav.menu}
        >
          <a href={home} aria-current={isHome ? "page" : undefined}>
            {nav.home}
          </a>
          <div className="tour-menu">
            <a
              href={url(locale, "tours")}
              aria-current={isHome ? undefined : "page"}
            >
              {nav.tours}
            </a>
            <button
              id="tours-toggle"
              aria-label={nav.tours}
              aria-expanded={panel === "tours"}
              aria-controls="subnav"
              onClick={() => setPanel(panel === "tours" ? null : "tours")}
            >
              <ChevronDown size={15} />
            </button>
            <div className="subnav" id="subnav" hidden={panel !== "tours"}>
              <a href={url(locale, "tours") + "#private"}>{individual}</a>
              <a href={url(locale, "tours") + "#group"}>{group}</a>
            </div>
          </div>
          {(["visa", "partner", "about", "contact"] as const).map((key) => (
            <a key={key} href={home + "#" + key}>
              {nav[key]}
            </a>
          ))}
        </nav>
        <div className="actions">
          <div className="lang-menu">
            <button
              id="lang-toggle"
              aria-expanded={panel === "lang"}
              aria-controls="langs"
              aria-label={nav.language}
              onClick={() => {
                setPanel(panel === "lang" ? null : "lang");
                setMobile(false);
              }}
            >
              <Globe size={18} />
              {locale.toUpperCase()}
              <ChevronDown size={14} />
            </button>
            <div id="langs" className="subnav" hidden={panel !== "lang"}>
              <Languages locale={locale} />
            </div>
          </div>
          <a href={home + "#contact"} className="button gold">
            <span>{nav.quote}</span>
            <span>{nav.quick}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
