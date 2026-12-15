"use client";

import { useLocale } from "@/lib/locale";
import { useEffect, useRef, useState } from "react";

const statsByLocale = {
  fr: [
    {
      value: "10",
      suffix: "+",
      label: "Ans d’expérience",
      text: "Télécoms, fibre optique et infrastructures numériques.",
    },
    {
      value: "1 000",
      suffix: "+",
      label: "Références en stock",
      text: "Disponibles en France et au Sénégal.",
    },
    {
      value: "8",
      suffix: "",
      label: "Partenaires officiels",
      text: "Sumitomo, VIAVI, Corning, PLP et quatre autres.",
    },
    {
      value: "6",
      suffix: "",
      label: "Pays couverts",
      text: "Sénégal, Gambie, Mali, Guinée, Burkina Faso et Côte d’Ivoire.",
    },
  ],
  en: [
    {
      value: "10",
      suffix: "+",
      label: "Years of experience",
      text: "Telecoms, fibre optics and digital infrastructure.",
    },
    {
      value: "1,000",
      suffix: "+",
      label: "References in stock",
      text: "Available in France and Senegal.",
    },
    {
      value: "8",
      suffix: "",
      label: "Official partners",
      text: "Sumitomo, VIAVI, Corning, PLP and four others.",
    },
    {
      value: "6",
      suffix: "",
      label: "Countries covered",
      text: "Senegal, Gambia, Mali, Guinea, Burkina Faso and Côte d’Ivoire.",
    },
  ],
} as const;

export function StatsSection() {
  const { locale, t } = useLocale();
  const stats = statsByLocale[locale];
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label={t("ALM Telecoms en chiffres", "ALM Telecoms in figures")}
      className={`stats-section section-canvas${inView ? " is-in" : ""}`}
    >
      <div className="stats-band">
        {stats.map((item) => (
          <article key={item.label}>
            <i aria-hidden="true" />
            <strong>
              {item.value}
              {item.suffix ? <b>{item.suffix}</b> : null}
            </strong>
            <span>{item.label}</span>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
