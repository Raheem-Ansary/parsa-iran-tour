import { Brand } from "../ui/Brand";
import Languages from "./Languages";
import { Preview } from "../ui/Preview";
import { contacts, type LocalProps } from "@/lib/content";
import { url } from "@/lib/locales";
import credits from "@/lib/credits.json";

// Footer 8's grouped links, contact column and copyright row.
export default function Footer8({ locale, t }: LocalProps) {
  const home = url(locale);
  return (
    <footer className="footer -type-2">
      <div className="container-1500">
        <div className="footer__row">
          <div>
            <Brand locale={locale} />
            <p className="motto">{t.hero.slogan}</p>
            <p>{t.intro}</p>
          </div>
          <div>
            <h3>{t.explore}</h3>
            <a href={home}>{t.nav.home}</a>
            <a href={url(locale, "tours")}>{t.nav.tours}</a>
            <a href={url(locale, "tours") + "#private"}>
              {t.types.private.title}
            </a>
            <a href={url(locale, "tours") + "#group"}>{t.types.group.title}</a>
          </div>
          <div>
            <h3>{t.info}</h3>
            {(["visa", "partner", "about", "contact"] as const).map((id) => (
              <a href={home + "#" + id} key={id}>
                {t.nav[id]}
              </a>
            ))}
            <Preview
              label={t.nav.privacy}
              note={t.preview}
              close={t.close}
              style="plain"
            />
          </div>
          <div>
            <h3>{t.nav.contact}</h3>
            {contacts.address && <address>{contacts.address}</address>}
            {contacts.phone ? (
              <a dir="ltr" href={"tel:" + contacts.phone}>
                {contacts.phone}
              </a>
            ) : (
              <span>{t.phone}</span>
            )}
            {contacts.email ? (
              <a dir="ltr" href={"mailto:" + contacts.email}>
                {contacts.email}
              </a>
            ) : (
              <span>{t.email}</span>
            )}
            {!contacts.address && <span>{t.office}</span>}
            {(["whatsapp", "telegram", "bale"] as const).map((k) =>
              contacts[k] ? (
                <a key={k} href={contacts[k]}>
                  {t[k]}
                </a>
              ) : (
                <span key={k}>{t[k]}</span>
              ),
            )}
          </div>
          <div>
            <h3>{t.follow}</h3>
            {contacts.linkedin ? (
              <a href={contacts.linkedin}>LinkedIn</a>
            ) : (
              <span>LinkedIn</span>
            )}
            {contacts.instagram ? (
              <a href={contacts.instagram}>Instagram</a>
            ) : (
              <span>Instagram</span>
            )}
            <h3>{t.languages}</h3>
            <Languages locale={locale} />
          </div>
        </div>
        <details className="credits">
          <summary>{t.credits}</summary>
          <p>{t.changes}</p>
          <ul dir="ltr">
            {credits.map(([file, name, license]) => (
              <li key={file}>
                <a
                  href={
                    "https://commons.wikimedia.org/wiki/File:" +
                    encodeURIComponent(file.replaceAll(" ", "_"))
                  }
                >
                  {file}
                </a>{" "}
                · {name} ·{" "}
                <a
                  href={"https://creativecommons.org/licenses/" + license + "/"}
                >
                  CC {license.toUpperCase().replace("/", " ")}
                </a>
              </li>
            ))}
          </ul>
        </details>
        <div className="copyright">
          <bdi>© {new Date().getFullYear()} Parsa Iran Tours</bdi>
          <bdi>parsairantours.ir</bdi>
        </div>
      </div>
    </footer>
  );
}
