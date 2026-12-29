"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import type { Content } from "@/lib/content";
import { direction, type Locale } from "@/lib/locales";
import { slides } from "@/lib/slides";
import { InquiryBar } from "./InquiryBar";

// Both frames crop the same landscape images to a shared height. Reuse the
// same URL for each slide so the narrow preview stays sharp without a second download.
const photoSizes = "(max-width:767px) 72vw, (max-width:1200px) 640px, 750px";

// Home 10's foreground row and asymmetric image pair. Only the photos change.
export default function Hero10({
  hero,
  photos,
  locale,
}: {
  hero: Content["hero"];
  photos: Content["photos"];
  locale: Locale;
}) {
  const [index, setIndex] = useState(0);
  const move = (delta: number) =>
    setIndex((i) => (i + delta + slides.length) % slides.length);
  const next = (index + 1) % slides.length;
  return (
    <section className="masthead -type-10" aria-label={hero.place}>
      <div className="container-1500">
        <div className="masthead__content">
          <p className="slogan">{hero.slogan}</p>
          <h1>{hero.title}</h1>
          <p className="summary">{hero.description}</p>
        </div>

        <div className="masthead__image">
          <div className="photo-frame">
            {slides.map((photo, i) => (
              <Image
                key={photo}
                src={"/images/" + photo + ".webp"}
                alt={photos[photo]}
                fill
                sizes={photoSizes}
                preload={i === 0}
                aria-hidden={i !== index}
                className={i === index ? "current" : ""}
              />
            ))}
          </div>
          <button
            type="button"
            className="photo-frame preview-photo"
            onClick={() => move(1)}
            aria-label={hero.next + " · " + photos[slides[next]]}
          >
            <Image
              key={slides[next]}
              src={"/images/" + slides[next] + ".webp"}
              alt=""
              fill
              sizes={photoSizes}
            />
          </button>
        </div>

        <div className="slide-bar">
          <div
            className="slide-controls"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                move(
                  (e.key === "ArrowRight" ? 1 : -1) *
                    (direction(locale) === "rtl" ? -1 : 1),
                );
              }
            }}
          >
            <button aria-label={hero.prev} onClick={() => move(-1)}>
              <ArrowLeft size={18} className="arrow" />
            </button>
            <span className="count" aria-live="polite" aria-atomic="true">
              <span className="sr">{photos[slides[index]]}</span>
              {String(index + 1).padStart(2, "0")}
              <span className="track">
                <i
                  style={{ width: ((index + 1) * 100) / slides.length + "%" }}
                />
              </span>
              <span>{String(slides.length).padStart(2, "0")}</span>
            </span>
            <button aria-label={hero.next} onClick={() => move(1)}>
              <ArrowRight size={18} className="arrow" />
            </button>
          </div>
          <span className="place">
            <MapPin size={16} aria-hidden />
            {hero.place}
          </span>
        </div>
        <InquiryBar action={hero.action} />
      </div>
    </section>
  );
}
