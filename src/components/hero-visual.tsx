"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

const poles = [
  { name: "Conseil", label: "Conseil et expertise" },
  { name: "Formation", label: "Formation et audit" },
  { name: "SAV", label: "SAV et maintenance" },
] as const;

const bars = [
  { pole: 0, h: "40%" },
  { pole: 0, h: "62%" },
  { pole: 1, h: "48%" },
  { pole: 1, h: "78%" },
  { pole: 2, h: "66%" },
  { pole: 2, h: "95%" },
] as const;

export function HeroVisual({
  src,
  alt,
  caption,
  ringId,
  ringText,
  title,
  detail,
  photoPosition,
  priority = false,
  active = 0,
  onSelect,
}: {
  src: string;
  alt: string;
  caption: string;
  ringId: string;
  ringText: string;
  title: string;
  detail: string;
  photoPosition: string;
  priority?: boolean;
  active?: number;
  onSelect?: (index: number) => void;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? active;

  return (
    <div className="hero-visual">
      <div className="hero-hatch" aria-hidden="true" />

      <div className="hero-frame">
        <figure className="hero-frame-img absolute inset-0 m-0">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            quality={75}
            sizes="(min-width: 1024px) 560px, 92vw"
            className="hero-frame-photo"
            style={{ objectPosition: photoPosition }}
          />
        </figure>
        <span className="hero-frame-caption">
          <i />
          {caption}
        </span>
      </div>

      <div className="hero-dim" aria-hidden="true">
        <span className="hero-dim-line" />
        <span className="hero-dim-label">Dakar</span>
      </div>

      <div className="hero-ring">
        <svg className="hero-ring-text" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path id={ringId} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
          </defs>
          <text>
            <textPath href={`#${ringId}`} textLength="289" lengthAdjust="spacing">
              {ringText}
            </textPath>
          </text>
        </svg>
        <span className="hero-ring-core">
          <ArrowUpRight />
        </span>
      </div>

      <div className="hero-chip" aria-hidden="true">
        <span className="hero-float">
          <GearIcon />
        </span>
      </div>

      <div className="hero-cert">
        <span className="hero-float hero-float--late">
          <span className="hero-cert-icon">
            <ShieldIcon />
          </span>
          <span>
            <strong>{title}</strong>
            <small>{detail}</small>
          </span>
        </span>
      </div>

      <div className="hero-stat">
        <span className="hero-float hero-float--later">
          <span className="hero-stat-kicker">{hovered === null ? "Pôles" : poles[hovered].name}</span>
          <strong className="hero-stat-num">3 services</strong>
          <span className="hero-bars" role="group" aria-label="Choisir un pôle">
            {bars.map((bar, barIndex) => (
              <button
                key={barIndex}
                type="button"
                className={shown === bar.pole ? "is-on" : ""}
                aria-pressed={active === bar.pole}
                aria-label={poles[bar.pole].label}
                onPointerEnter={() => setHovered(bar.pole)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(bar.pole)}
                onBlur={() => setHovered(null)}
                onClick={() => onSelect?.(bar.pole)}
              >
                <i style={{ "--h": bar.h } as CSSProperties} />
              </button>
            ))}
          </span>
        </span>
      </div>
    </div>
  );
}

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m9 12 2 2 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg className="hero-gear" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.6" fill="var(--accent)" stroke="none" />
    </svg>
  );
}
