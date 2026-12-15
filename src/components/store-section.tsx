"use client";

import { StoreReveal } from "@/components/store-reveal";
import {
  storeFactsByLocale,
  storeIntroByLocale,
  storeItemsByLocale,
  storePartners,
} from "@/content/store";
import { useLocale, useLocalized } from "@/lib/locale";
import Image from "next/image";

export function StoreSection() {
  const { t } = useLocale();
  const storeIntro = useLocalized(storeIntroByLocale);
  const storeFacts = useLocalized(storeFactsByLocale);
  const storeItems = useLocalized(storeItemsByLocale);

  return (
    <section id="fiber-store" className="store-section" aria-labelledby="store-title">
      <StoreReveal />
      <div className="store-wrap">
        <header className="store-head">
          <div>
            <div className="store-kicker">
              <span className="store-pill">
                <i />
                {storeIntro.label}
              </span>
              <span className="store-index">
                {storeIntro.index} / {t("Catalogue", "Catalogue")}
              </span>
            </div>
            <h2 id="store-title" className="store-title">
              {storeIntro.title[0]}
              <span>{storeIntro.title[1]}</span>
              {storeIntro.title[2]}
            </h2>
          </div>
          <div className="store-aside">
            <p>{storeIntro.text}</p>
            <ul className="store-facts">
              {storeFacts.map((fact) => (
                <li key={fact.label}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <p className="store-partners">
          <span>{t("Partenaires officiels", "Official partners")}</span>
          {storePartners.map((name) => (
            <b key={name}>{name}</b>
          ))}
        </p>

        <div className="store-grid">
          {storeItems.map((item) => (
            <article key={item.code} className="store-card">
              <div className="store-photo">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={640}
                  height={640}
                  quality={75}
                  sizes="(min-width: 980px) 280px, (min-width: 720px) 46vw, 92vw"
                />
              </div>
              <header>
                <span className="store-code">{item.code}</span>
              </header>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a
                href={`/demander-un-devis?besoin=store&sujet=${encodeURIComponent(item.title)}`}
                aria-label={`${t("Demander un devis", "Request a quote")} — ${item.title}`}
              >
                {t("Devis", "Quote")}
                <Arrow />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" />
    </svg>
  );
}
