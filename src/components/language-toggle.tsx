"use client";

import { useLocale, type Locale } from "@/lib/locale";
import type { JSX } from "react";

const OPTIONS: { id: Locale; label: string; Flag: () => JSX.Element }[] = [
  { id: "fr", label: "FR", Flag: FlagFR },
  { id: "en", label: "EN", Flag: FlagGB },
];

export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      className="lang-switch"
      role="group"
      aria-label={t("Choisir la langue", "Choose language")}
    >
      {OPTIONS.map((option) => {
        const active = locale === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            aria-label={option.id === "fr" ? "Français" : "English"}
            onClick={() => setLocale(option.id)}
            className={`lang-switch__btn${active ? " is-active" : ""}`}
          >
            <option.Flag />
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function FlagFR() {
  return (
    <svg viewBox="0 0 21 15" className="lang-switch__flag" aria-hidden="true">
      <rect width="21" height="15" rx="2" fill="#ED2939" />
      <rect width="14" height="15" rx="0" fill="#fff" />
      <rect width="7" height="15" fill="#002395" />
    </svg>
  );
}

function FlagGB() {
  return (
    <svg viewBox="0 0 21 15" className="lang-switch__flag" aria-hidden="true">
      <rect width="21" height="15" rx="2" fill="#012169" />
      <path d="M0 0L21 15M21 0L0 15" stroke="#fff" strokeWidth="3" />
      <path d="M0 0L21 15M21 0L0 15" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M10.5 0V15M0 7.5H21" stroke="#fff" strokeWidth="5" />
      <path d="M10.5 0V15M0 7.5H21" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}
