"use client";

import { processIntroByLocale, processStepsByLocale } from "@/content/process";
import { useLocalized } from "@/lib/locale";
import { useEffect, useRef, useState } from "react";

const slots = [0, 1, 2, 3, 4, 5];

function TowerArt() {
  return (
    <svg viewBox="0 0 188 328" fill="none" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path className="wave" d="M112 62c14 8 22 22 22 36" stroke="#bf471b" strokeWidth="2.4" strokeLinecap="round" />
      <path className="wave is-b" d="M118 50c20 12 32 32 32 52" stroke="#bf471b" strokeWidth="2" strokeLinecap="round" />
      <path className="wave is-c" d="M124 38c26 16 42 42 42 68" stroke="#bf471b" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M74 8v30" stroke="#d5d0c8" strokeWidth="2" />
      <rect x="60" y="16" width="7" height="18" rx="1" fill="#f6f3ee" />
      <rect x="70" y="12" width="7" height="24" rx="1" fill="#e7e3da" />
      <rect x="80" y="18" width="7" height="16" rx="1" fill="#c8c4bb" />
      <path d="M64 44h22" stroke="#d5d0c8" strokeWidth="2.2" />
      <ellipse cx="48" cy="78" rx="15" ry="10" fill="#f3f1ec" transform="rotate(-18 48 78)" />
      <ellipse cx="48" cy="78" rx="5.5" ry="3.6" fill="#6d727a" transform="rotate(-18 48 78)" />
      <path d="M58 86 68 112" stroke="#c8c4bb" strokeWidth="2" />
      <ellipse cx="102" cy="104" rx="14" ry="9.5" fill="#fbfaf7" transform="rotate(16 102 104)" />
      <ellipse cx="102" cy="104" rx="5" ry="3.2" fill="#6d727a" transform="rotate(16 102 104)" />
      <path d="M92 112 82 136" stroke="#c8c4bb" strokeWidth="2" />
      <path d="M66 46 42 316" stroke="#e6e2db" strokeWidth="2.5" />
      <path d="M86 46 110 316" stroke="#c8c4bb" strokeWidth="2.5" />
      <path d="M64 96h24M60 146h32M56 196h40M52 246h48M48 296h56" stroke="#d5d0c8" strokeWidth="1.5" />
      <path d="M64 96 92 146M88 96 60 146M60 146 96 196M92 146 56 196M56 196 100 246M96 196 52 246M52 246 104 296M100 246 48 296" stroke="#9aa1a9" strokeWidth="1.15" />
      <path d="M52 292c6-40 10-100 14-220" stroke="#bf471b" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="26" cy="308" r="18" fill="#bf471b" />
      <circle cx="26" cy="308" r="11" fill="#8d3012" />
      <circle cx="26" cy="308" r="4.5" fill="#141414" />
      <path d="M40 300c10-16 8-40 16-70" stroke="#d5d0c8" strokeWidth="1.6" />
      <rect x="96" y="274" width="34" height="42" rx="2" fill="#d5d0c8" />
      <rect x="101" y="280" width="24" height="16" rx="1" fill="#6d727a" />
      <path d="M113 286 118 294h-10z" fill="#bf471b" />
    </svg>
  );
}

function Tower() {
  return (
    <div className="work-tower">
      <TowerArt />
    </div>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="currentColor" />
      <path d="M4.5 8.2 6.8 10.4 11.5 5.6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProcessSection() {
  const processIntro = useLocalized(processIntroByLocale);
  const processSteps = useLocalized(processStepsByLocale);
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const step = processSteps[index];
  const progress = index / (processSteps.length - 1);
  const floors = [...processSteps].reverse();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const total = section.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const scrolled = Math.min(Math.max(-section.getBoundingClientRect().top, 0), total);
      const next = Math.min(processSteps.length - 1, Math.floor((scrolled / total) * processSteps.length));
      setIndex((current) => (current === next ? current : next));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  function goTo(itemIndex: number) {
    const section = sectionRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!section || reduced) {
      setIndex(itemIndex);
      return;
    }
    const total = section.offsetHeight - window.innerHeight;
    const start = window.scrollY + section.getBoundingClientRect().top;
    const band = total / processSteps.length;
    window.scrollTo({ top: start + band * itemIndex + 8, behavior: "smooth" });
  }

  return (
    <section id="methode" ref={sectionRef} className="work" aria-labelledby="methode-title">
      <div className="work-pin">
      <div className="work-wrap">
        <header className="work-head">
          <div className="work-kicker">
            <span>
              <i aria-hidden="true" />
              {processIntro.kicker}
            </span>
            <b>{processIntro.index}</b>
          </div>
          <div className="work-title-row">
            <h2 id="methode-title">
              {processIntro.title} <em>{processIntro.accent}</em>
            </h2>
            <p className="work-note">{processIntro.note}</p>
          </div>
        </header>

        <div className="work-main">
          <article className="work-story" aria-live="polite">
            <p className="work-count">
              <b>{step.code}</b>
              <span>/ {String(processSteps.length).padStart(2, "0")}</span>
            </p>
            <div key={step.id} className="work-copy">
              <p className="work-tag">{step.badge}</p>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul>
                {step.points.map((point) => (
                  <li key={point}>
                    <Check />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <div className="work-stage" aria-hidden="true">
            <p className="work-pct">
              <b>{step.percent} %</b> du lien
            </p>
            <ol>
              {floors.map((floor) => {
                const floorIndex = processSteps.findIndex((item) => item.id === floor.id);
                const state = floorIndex === index ? "is-on" : floorIndex < index ? "is-done" : "is-wait";
                return (
                  <li key={floor.id} className={state}>
                    <span className="work-slab">
                      {slots.map((slot) => (
                        <i key={slot} />
                      ))}
                    </span>
                    {floorIndex === processSteps.length - 1 && index === floorIndex ? <em>Remis</em> : null}
                    <span>
                      L{floorIndex + 1} · {floor.short}
                    </span>
                  </li>
                );
              })}
            </ol>
            <Tower />
          </div>
        </div>

        <ol className="work-line" style={{ ["--fill" as string]: String(progress) }}>
          {processSteps.map((item, itemIndex) => {
            const state = itemIndex === index ? "is-on" : itemIndex < index ? "is-done" : "";
            return (
              <li key={item.id} className={state}>
                <button type="button" aria-current={itemIndex === index ? "step" : undefined} onClick={() => goTo(itemIndex)}>
                  <i aria-hidden="true" />
                  <span>{item.short}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      </div>
    </section>
  );
}
