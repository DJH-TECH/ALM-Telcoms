"use client";

import { aboutTabsByLocale } from "@/content/about";
import { useLocale, useLocalized } from "@/lib/locale";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const titleWordsByLocale = {
  fr: [
    { text: "Nous", accent: false },
    { text: "prenons", accent: false },
    { text: "soin", accent: false },
    { text: "du", accent: false },
    { text: "réseau", accent: false },
    { text: "qui", accent: false },
    { text: "relie", accent: true },
    { text: "vos", accent: true },
    { text: "sites.", accent: true },
  ],
  en: [
    { text: "We", accent: false },
    { text: "care", accent: false },
    { text: "for", accent: false },
    { text: "the", accent: false },
    { text: "network", accent: false },
    { text: "that", accent: false },
    { text: "links", accent: true },
    { text: "your", accent: true },
    { text: "sites.", accent: true },
  ],
} as const;

function setFillOrigin(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--bx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--by", `${event.clientY - rect.top}px`);
}

export function AboutSection() {
  const { t } = useLocale();
  const aboutTabs = useLocalized(aboutTabsByLocale);
  const titleWords = useLocalized(titleWordsByLocale);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tab = aboutTabs[active];

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    const words = [...title.querySelectorAll<HTMLElement>(".about-charge-word")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const paint = (charge: number) => {
      const count = words.length;
      words.forEach((word, index) => {
        const start = index / count;
        const local = (charge - start) * count;
        word.style.setProperty("--w", String(Math.min(1, Math.max(0, local))));
      });
    };

    if (reduced.matches) {
      paint(1);
      return;
    }

    let frame = 0;
    let last = -1;
    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    const update = () => {
      frame = 0;
      const top = title.getBoundingClientRect().top;
      const start = window.innerHeight * 0.9;
      const end = window.innerHeight * 0.38;
      const charge = Math.min(1, Math.max(0, (start - top) / (start - end)));
      if (charge === last) return;
      last = charge;
      paint(charge);
      if (charge === 1) stop();
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return stop;
  }, []);

  return (
    <section
      id="a-propos"
      ref={sectionRef}
      aria-labelledby="about-title"
      className={`about-section section-canvas${inView ? " is-in" : ""}`}
    >
      <div className="about-grid">
        <div className="about-collage">
          <span className="about-ringlet" aria-hidden="true" />
          <div className="about-dim" aria-hidden="true">
            <span>Zone B</span>
          </div>
          <span className="about-dots" aria-hidden="true" />

          <figure className="about-arch">
            <Image
              src="/conseil-alm.jpg"
              alt="Ingénieurs ALM Telecoms en conseil devant le réseau"
              fill
              quality={75}
              sizes="(min-width: 1024px) 340px, 80vw"
              className="about-photo"
            />
          </figure>

          <figure className="about-sub">
            <Image
              src="/sav-labo.jpg"
              alt="Ingénieurs ALM Telecoms au laboratoire de maintenance à Dakar"
              fill
              quality={75}
              sizes="(min-width: 1024px) 250px, 58vw"
              className="about-photo"
            />
          </figure>

          <div className="about-badge" aria-hidden="true">
            <svg className="about-badge-ring" viewBox="0 0 100 100">
              <circle className="about-badge-track" cx="50" cy="50" r="46" />
              <circle className="about-badge-bar" cx="50" cy="50" r="46" />
            </svg>
            <strong>+10</strong>
            <span>
              Ans
              <br />
              d’expérience
            </span>
          </div>

          <div className="about-chip">
            <span className="about-marks" aria-hidden="true">
              <i>C</i>
              <i>F</i>
              <i>S</i>
            </span>
            <span>
              <strong>3 pôles</strong>
              <small>Conseil · Formation · SAV</small>
            </span>
          </div>
        </div>

        <div className="about-copy">
          <div className="about-kicker">
            <span className="about-eyebrow">
              <i />
              {t("À propos d’ALM", "About ALM")}
            </span>
            <span className="about-index">02 / Qui sommes-nous</span>
          </div>

          <h2 id="about-title" ref={titleRef} className="about-title">
            {titleWords.map((word) => (
              <span
                key={word.text}
                className={word.accent ? "about-charge-word is-accent" : "about-charge-word"}
              >
                {word.text}
                <i aria-hidden="true">{word.text}</i>
              </span>
            ))}
          </h2>

          <p className="about-lead">
            Depuis Dakar, ALM Telecoms accompagne vos liens fibre optique : étude, architecture,
            installation, formation des équipes et maintenance en laboratoire.
          </p>

          <div className="about-tabs">
            <div className="about-tablist" role="tablist" aria-label="Notre approche">
              {aboutTabs.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`about-tab-${item.id}`}
                    aria-controls={`about-panel-${item.id}`}
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    className={selected ? "is-active" : undefined}
                    onClick={() => setActive(index)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div
              key={tab.id}
              className="about-panel"
              role="tabpanel"
              id={`about-panel-${tab.id}`}
              aria-labelledby={`about-tab-${tab.id}`}
            >
              <p>{tab.text}</p>
              <ul className={tab.points.length > 2 ? "is-cols" : undefined}>
                {tab.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-foot">
            <a
              href="#contact"
              onPointerEnter={setFillOrigin}
              onPointerLeave={setFillOrigin}
              className="fill-btn fill-btn--dark inline-flex h-14 items-center gap-3 rounded-full pr-1.5 pl-6 text-sm font-semibold"
            >
              {t("En savoir plus sur nous", "Learn more about us")}
              <span className="fill-icon grid size-11 place-items-center rounded-full">
                <ArrowUpRight />
              </span>
            </a>
            <div className="about-sign">
              <span>ALM</span>
              <span className="about-sign-copy">
                <svg className="about-sign-mark" viewBox="0 0 128 36" aria-hidden="true">
                  <path
                    pathLength="1"
                    d="M4 26c8-2 10-16 16-14 6 2 2 14 10 8 8-6 12-16 20-8 6 6 4 14 12 8 10-8 18-12 26-2 8 10 16 6 28-4"
                  />
                </svg>
                <small>
                  <b>ALM Telecoms</b> · Dakar
                </small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        d="M7 17L17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
