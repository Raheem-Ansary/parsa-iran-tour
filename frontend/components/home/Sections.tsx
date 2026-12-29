import Image from "next/image";
import {
  ArrowRight,
  BusFront,
  Plane,
  TrainFront,
  BookOpenText,
} from "lucide-react";
import {
  methods,
  attractions,
  categories,
  contacts,
  type LocalProps,
  type Content,
} from "@/lib/content";
import { url } from "@/lib/locales";
import { GroupInquiry, InquirySummary } from "./InquiryBar";
import { Preview } from "../ui/Preview";

function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="sectionTitle -md">
      <h2 className="sectionTitle__title">{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
const icons = { road: BusFront, air: Plane, rail: TrainFront };
// PopularRoutes image and text hierarchy in the responsive Blog3 grid.
export function Travel({
  t,
  locale,
  detail = false,
}: LocalProps & { detail?: boolean }) {
  return (
    <section id="travel" className="section container-1500">
      {detail ? (
        <div className="sectionTitle">
          <h1>{t.nav.tours}</h1>
          <p>{t.origin}</p>
        </div>
      ) : (
        <SectionTitle title={t.travelTitle} text={t.travelText} />
      )}
      <div className="row gy-4">
        {methods.map((key) => {
          const item = t.travel[key],
            Icon = icons[key];
          return (
            <div className="col-md-4" key={key}>
              <article className="travelCard" id={key}>
                <div className="cardImage">
                  <div className="cardImage__content">
                    <Image
                      fill
                      alt={item.alt}
                      sizes="(max-width:767px) 95vw, 32vw"
                      src={
                        "/images/" + key + (key === "road" ? ".webp" : ".jpg")
                      }
                    />
                  </div>
                </div>
                <div className="travelCard__content">
                  <h3>
                    <Icon />
                    {item.title}
                  </h3>
                  <p>{item.description}</p>
                  <a
                    className="text-link"
                    href={
                      detail
                        ? url(locale) + "#contact"
                        : url(locale, "tours") + "#" + key
                    }
                  >
                    {detail ? t.hero.action : item.action}
                    <ArrowRight className="arrow" size={18} />
                  </a>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Home 10 TopDestinations type 3, with optional visits in place of property links.
export function TopDestinations({ t }: { t: Content }) {
  return (
    <section className="section discover" id="discover">
      <div className="container-1500">
        <SectionTitle title={t.discover} text={t.optional} />
        <div className="row gy-4">
          {attractions.map((key) => {
            const item = t.visits[key];
            return (
              <div className="col-md-4" key={key}>
                <article className="citiesCard -type-3">
                  <div className="citiesCard__image">
                    <Image
                      src={"/images/" + key + ".webp"}
                      alt={item.alt}
                      fill
                      sizes="(max-width:767px) 95vw, 32vw"
                    />
                  </div>
                  <div className="citiesCard__content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function Tours({
  t,
  locale,
  detail = false,
}: LocalProps & { detail?: boolean }) {
  return (
    <section className="section container-1500 tours" id="tours">
      <SectionTitle title={t.choose} />
      <div className="row gy-4">
        {categories.map((key) => {
          const item = t.types[key];
          const goToDetail = key === "private" && !detail;
          return (
            <div key={key} className="col-lg-6">
              <article className="category" id={key}>
                <div className="portrait">
                  <Image
                    src={"/images/" + key + ".webp"}
                    alt={item.alt}
                    fill
                    sizes="(max-width:991px) 33vw, 18vw"
                  />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {key === "group" && !detail ? (
                    <GroupInquiry>
                      {item.action}
                      <ArrowRight className="arrow" size={17} />
                    </GroupInquiry>
                  ) : (
                    <a
                      className="text-link"
                      href={
                        goToDetail
                          ? url(locale, "tours") + "#private"
                          : url(locale) + "#contact"
                      }
                    >
                      {detail && key === "private"
                        ? t.hero.action
                        : item.action}
                      <ArrowRight className="arrow" size={17} />
                    </a>
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Information({ t, locale }: LocalProps) {
  const preview = { note: t.preview, close: t.close };
  return (
    <>
      <section className="section-bg" id="visa">
        <div className="container-1500 strip">
          <BookOpenText size={48} strokeWidth={1.4} />
          <div>
            <h2>{t.visa}</h2>
            <p>{t.visaText}</p>
          </div>
          <Preview
            label={t.visaAction}
            {...preview}
            style={locale === "fa" ? "text-link" : "button teal"}
          />
        </div>
      </section>
      <section className="section container-1500 company">
        <div id="about">
          <h2>{t.about}</h2>
          <p>{t.intro}</p>
          <Preview label={t.nav.about} {...preview} />
        </div>
        <div id="partner">
          <h2>{t.partner}</h2>
          <p>{t.partnerText}</p>
          <Preview label={t.proposal} {...preview} />
        </div>
      </section>
    </>
  );
}

function ChannelIcon({ name }: { name: "telegram" | "bale" | "whatsapp" }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {name === "telegram" ? (
        <path d="M2 11 22 3 18 21 10 15 17 8 8 13 2 11Z" />
      ) : name === "bale" ? (
        <path d="M3 8Q3 3 8 3H16Q21 3 21 8V14Q21 19 16 19H10L4 22V17Q3 16 3 14ZM7 11l3 3 7-7" />
      ) : (
        <>
          <path d="M3.8 16A9.5 9.5 0 1 1 8 20.5L2.5 22Z" />
          <path
            d="M7.5 7q-2 3 3 7.5t6.5 1l-3-2-1.3 1q-3-1.5-3.5-4l1-1L8.7 7Z"
            fill="currentColor"
            strokeWidth="1"
          />
        </>
      )}
    </svg>
  );
}
export function Contact({ t, locale }: LocalProps) {
  const order =
    locale === "fa"
      ? (["bale", "whatsapp", "telegram"] as const)
      : (["whatsapp", "telegram", "bale"] as const);
  return (
    <section className="contact" id="contact" tabIndex={-1}>
      <div className="strip container-1500">
        <div>
          <h2>{t.team}</h2>
          <p>{t.teamText}</p>
          <InquirySummary labels={t.inquiry} />
        </div>
        <div>
          <div className="channels">
            {order.map((key) => {
              const link = contacts[key],
                label = (
                  <>
                    <ChannelIcon name={key} />
                    {t[key]}
                  </>
                );
              return link ? (
                <a className="button" key={key} href={link}>
                  {label}
                </a>
              ) : (
                <button className="button" disabled key={key}>
                  {label}
                </button>
              );
            })}
          </div>
          {!order.some((k) => contacts[k]) && <small>{t.offline}</small>}
        </div>
      </div>
    </section>
  );
}
