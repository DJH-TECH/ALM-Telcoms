"use client";

import { useLocale } from "@/lib/locale";

const credentialsByLocale = {
  fr: [
    "Membre WBBA",
    "+10 ans d’expertise",
    "8 partenaires officiels",
    "6 pays couverts",
    "1 000 références",
    "Zone B · Dakar",
  ],
  en: [
    "WBBA member",
    "10+ years of expertise",
    "8 official partners",
    "6 countries covered",
    "1,000 references",
    "Zone B · Dakar",
  ],
} as const;

const servicesByLocale = {
  fr: [
    "Conseil et expertise",
    "Formation et audit",
    "SAV et maintenance",
    "Fibre optique",
    "Réseaux FTTx",
    "Transmission optique",
    "Audit et test",
    "Fourniture d’équipements",
  ],
  en: [
    "Consulting & expertise",
    "Training & audit",
    "After-sales & maintenance",
    "Fibre optics",
    "FTTx networks",
    "Optical transmission",
    "Audit & testing",
    "Equipment supply",
  ],
} as const;

function Ribbon({
  items,
  tone,
}: {
  items: readonly string[];
  tone: "dark" | "accent";
}) {
  const sequence = Array.from({ length: 2 }, () => items).flat();

  return (
    <div className={`ticker-ribbon is-${tone}`} aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <p key={copy}>
            {sequence.map((item, index) => (
              <span className="ticker-item" key={`${copy}-${index}`}>
                {item}
                <i aria-hidden="true" />
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}

export function TickerSection() {
  const { locale, t } = useLocale();

  return (
    <section
      className="ticker-section"
      aria-label={t("Savoir-faire et repères ALM Telecoms", "ALM Telecoms expertise and landmarks")}
    >
      <Ribbon items={credentialsByLocale[locale]} tone="dark" />
      <Ribbon items={servicesByLocale[locale]} tone="accent" />
    </section>
  );
}
