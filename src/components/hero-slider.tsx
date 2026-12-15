"use client";

import { HeroVisual } from "@/components/hero-visual";
import { heroSlidesByLocale } from "@/content/hero";
import { useLocale, useLocalized } from "@/lib/locale";
import { useEffect, useRef, useState, type PointerEvent } from "react";

function setFillOrigin(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--bx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--by", `${event.clientY - rect.top}px`);
}

let reduceMotion: boolean | null = null;
let moveFrame = 0;
let pendingX = 0;
let pendingY = 0;
let pendingNode: HTMLElement | null = null;

function trackSection(event: PointerEvent<HTMLElement>) {
  const node = event.currentTarget;
  pendingX = event.clientX;
  pendingY = event.clientY;
  pendingNode = node;
  if (moveFrame) return;
  moveFrame = window.requestAnimationFrame(() => {
    moveFrame = 0;
    const target = pendingNode;
    if (!target) return;
    if (reduceMotion === null) {
      reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    if (reduceMotion) return;
    const rect = target.getBoundingClientRect();
    const x = (pendingX - rect.left) / rect.width - 0.5;
    const y = (pendingY - rect.top) / rect.height - 0.5;
    target.style.setProperty("--px", x.toFixed(3));
    target.style.setProperty("--py", y.toFixed(3));
  });
}

function resetSection(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--px", "0");
  event.currentTarget.style.setProperty("--py", "0");
}

export function HeroSlider() {
  const { t } = useLocale();
  const heroSlides = useLocalized(heroSlidesByLocale);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [leaving, setLeaving] = useState<number | null>(null);
  const indexRef = useRef(0);
  const slide = heroSlides[index];
  const previous = leaving === null ? null : heroSlides[leaving];
  const count = heroSlides.length;

  function show(next: number) {
    const current = indexRef.current;
    const safe = (next + count) % count;
    if (safe === current) return;
    indexRef.current = safe;
    setLeaving(current);
    setIndex(safe);
  }

  function go(step: number) {
    show(indexRef.current + step);
  }

  useEffect(() => {
    if (leaving === null) return;
    const timer = window.setTimeout(() => setLeaving(null), 800);
    return () => window.clearTimeout(timer);
  }, [leaving, index]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      const current = indexRef.current;
      const next = (current + 1) % heroSlides.length;
      indexRef.current = next;
      setLeaving(current);
      setIndex(next);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Présentation ALM Telecoms"
      className={`hero-slider relative isolate mx-auto flex min-h-dvh w-full max-w-[var(--bx-container)] flex-col px-5 pt-32 sm:px-8 sm:pt-[148px] lg:h-dvh ${paused ? "is-paused" : ""}`}
      onPointerMove={trackSection}
      onPointerLeave={resetSection}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span key={slide.id} className="hero-word" aria-hidden="true">
        {slide.badge}
      </span>
      <div className="font-mono flex items-center gap-4 text-xs font-semibold tracking-[0.16em] text-neutral-500 uppercase">
        <span className="text-neutral-950">
          {String(index + 1).padStart(2, "0")}
          <span className="text-neutral-400"> / {String(count).padStart(2, "0")}</span>
        </span>
        <span className="h-px w-10 bg-neutral-300" />
        <span>Dakar, Sénégal</span>
      </div>

      <div className={`hero-stage mt-2 grid min-h-0 flex-1 items-start gap-8 ${"visual" in slide ? "lg:grid-cols-[minmax(0,1fr)_auto]" : ""}`}>
      <div className="max-w-3xl">
          <p className="font-mono inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white py-1.5 pr-4 pl-1.5 text-[11.5px] font-semibold tracking-[0.1em] text-neutral-800 uppercase">
            <span className="badge-dot" aria-hidden="true" />
            {slide.badge}
          </p>

          <h1 className="type-title mt-4 text-neutral-950 uppercase">
            {slide.lines.map((line, lineIndex) => {
              const previousLine = previous?.lines[lineIndex];
              const entering = previous !== null;
              return (
                <span key={lineIndex} className="line-mask">
                  {previousLine ? (
                    <span
                      className={
                        lineIndex === previous.accent
                          ? "line-swap line-out text-accent"
                          : "line-swap line-out"
                      }
                      style={{ animationDelay: `${lineIndex * 0.03}s` }}
                    >
                      {previousLine}
                    </span>
                  ) : null}
                  <span
                    key={slide.id}
                    className={
                      lineIndex === slide.accent
                        ? entering
                          ? "line-swap line-in text-accent"
                          : "line-swap text-accent"
                        : entering
                          ? "line-swap line-in"
                          : "line-swap"
                    }
                    style={entering ? { animationDelay: `${0.02 + lineIndex * 0.05}s` } : undefined}
                  >
                    {lineIndex === slide.accent ? <FillLine text={line} /> : line}
                  </span>
                </span>
              );
            })}
          </h1>

          <p className="mt-4 max-w-xl text-[18px] leading-[1.6] font-normal text-neutral-600 text-justify hyphens-auto">
            {slide.text}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href={slide.cta.href}
              onPointerEnter={setFillOrigin}
              onPointerLeave={setFillOrigin}
              className="fill-btn fill-btn--accent inline-flex h-14 items-center gap-3 rounded-full pr-1.5 pl-6 text-sm font-semibold"
            >
              {slide.cta.label}
              <span className="fill-icon grid size-11 place-items-center rounded-full">
                <ArrowUpRight />
              </span>
            </a>
            <a
              href={slide.secondary.href}
              className="play-link inline-flex items-center gap-3 text-sm font-semibold text-neutral-950"
            >
              <span className="play-circle grid size-12 place-items-center rounded-full bg-white">
                <EyeIcon />
              </span>
              {slide.secondary.label}
            </a>
          </div>

          <div className="hero-trust">
            <div className="hero-trust-faces" aria-hidden="true">
              <span className="is-jh">JH</span>
              <span className="is-ak">AK</span>
              <span className="is-rs">RS</span>
              <span className="is-more">+2k</span>
            </div>
            <div className="hero-trust-text">
              <span className="hero-stars" aria-label="Note de 4,9 sur 5">★★★★★</span>
              <span>
                <b>Note de 4,9/5</b> attribuée par plus de 2 300 entreprises <span className="hero-trust-place">à Dakar</span>
              </span>
            </div>
          </div>
      </div>
        {"visual" in slide ? (
          <HeroVisual {...slide.visual} priority={index === 0} active={index} onSelect={show} />
        ) : null}
      </div>

      <div className="mt-auto grid shrink-0 items-end gap-6 pt-6 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:gap-7">
        <div className="grid grid-cols-3 gap-[18px]">
          {heroSlides.map((item, itemIndex) => {
            const active = itemIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => show(itemIndex)}
                aria-current={active ? "true" : undefined}
                className="pager-item grid grid-cols-[auto_1fr] gap-x-2.5 pb-6 text-left"
              >
                <span className="font-mono text-xs font-semibold">
                  {String(itemIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold">{item.tab}</span>
                <span className="pager-track col-span-2">
                  <i key={active ? index : "off"} className={active ? "is-on" : ""} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 pb-6">
          <button
            type="button"
            aria-label="Diapositive précédente"
            onClick={() => go(-1)}
            className="slide-arrow is-prev grid size-14 place-items-center rounded-full border border-[#0f1115]/15 text-[#0f1115]"
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            aria-label="Diapositive suivante"
            onClick={() => go(1)}
            className="slide-arrow is-next grid size-14 place-items-center rounded-full border border-[#0f1115]/15 text-[#0f1115]"
          >
            <ArrowRight />
          </button>
        </div>

        <div className="hours-card">
          <span className="grid size-[52px] shrink-0 place-items-center rounded-[14px] bg-accent text-white">
            <CalendarIcon />
          </span>
          <span className="flex flex-col gap-[3px]">
            <span className="font-mono flex items-center gap-[7px] text-[10.5px] font-semibold tracking-[0.1em] text-accent uppercase">
              <span className="hours-dot" />
              Horaires
            </span>
            <strong className="text-[14px] leading-snug font-bold">
              {t("Du lundi au vendredi · 8h30 – 17h30", "Monday to Friday · 8:30 – 17:30")}
            </strong>
            <small className="text-[13px] leading-snug text-white/60">
              {t(
                "Samedi et dimanche : Ligne d'urgence uniquement",
                "Saturday and Sunday: emergency line only",
              )}
            </small>
          </span>
        </div>
      </div>
    </section>
  );
}

function FillLine({ text }: { text: string }) {
  return (
    <span className="fill-word">
      <span className="fill-word-outline" aria-hidden="true">
        {text}
      </span>
      <span className="fill-word-ink">{text}</span>
    </span>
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

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
      <rect x="4" y="5" width="16" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 3.5v3M16 3.5v3M4 10h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        d="M19 12H5M11 6l-6 6 6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
