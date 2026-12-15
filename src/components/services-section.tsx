"use client";

import {
  servicesByLocale,
  servicesCtaByLocale,
  servicesIntroByLocale,
} from "@/content/services";
import { useLocalized } from "@/lib/locale";
import Image from "next/image";
import { useEffect, useRef, useState, type SVGProps } from "react";

const icons = [ConsultIcon, TrainIcon, LabIcon, NetworkIcon, FibreIcon, StockIcon];

export function ServicesSection() {
  const services = useLocalized(servicesByLocale);
  const servicesCta = useLocalized(servicesCtaByLocale);
  const servicesIntro = useLocalized(servicesIntroByLocale);
  const [active, setActive] = useState(0);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const lock = useRef(0);
  const activeRef = useRef(0);
  const service = services[active];

  function activate(index: number) {
    if (index === activeRef.current) return;
    activeRef.current = index;
    setActive(index);
  }

  useEffect(() => {
    let frame = 0;
    const pick = () => {
      frame = 0;
      if (performance.now() < lock.current) return;
      const section = document.getElementById("services");
      if (!section) return;
      const box = section.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const line = window.innerHeight * 0.34;
      let best = activeRef.current;
      let bestDist = Infinity;
      cards.current.forEach((node, index) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        if (rect.bottom < 80 || rect.top > window.innerHeight) return;
        const dist = Math.abs(rect.top - line);
        if (dist < bestDist) {
          bestDist = dist;
          best = index;
        }
      });
      if (best !== activeRef.current) activate(best);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function show(next: number) {
    const index = (next + services.length) % services.length;
    lock.current = performance.now() + 900;
    activate(index);
    const node = cards.current[index];
    if (!node) return;
    const top = node.getBoundingClientRect().top + window.scrollY - Math.min(220, window.innerHeight * 0.22);
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  return (
    <section id="services" className="svc-section" aria-labelledby="services-title">
      <div className="svc-wrap">
        <header className="svc-head">
          <div className="svc-intro">
            <div className="svc-kicker">
              <span className="svc-pill">
                <i />
                {servicesIntro.label}
              </span>
              <span className="svc-index">
                {servicesIntro.index} / Ce que nous faisons
              </span>
            </div>
            <h2 id="services-title" className="svc-title">
              {servicesIntro.title[0]}
              <span>{servicesIntro.title[1]}</span>
              {servicesIntro.title[2]}
            </h2>
          </div>
          <div className="svc-aside">
            <p>{servicesIntro.text}</p>
            <span className="svc-scroll">
              <i aria-hidden="true" />
              {servicesIntro.hint}
            </span>
          </div>
        </header>

        <div className="svc-layout">
          <div className="svc-stage">
            <article className="svc-device" aria-live="polite">
              <div className="svc-device-top">
                <span className="svc-live">
                  <i />
                  En cours
                </span>
                <span className="svc-wo">ALM-{service.code}</span>
                <span className="svc-meter" aria-hidden="true">
                  {services.map((item, index) => (
                    <i key={item.id} className={index <= active ? "is-on" : undefined} />
                  ))}
                </span>
              </div>
              <div className="svc-screen">
                <div className="svc-media">
                  <Image
                    key={service.id}
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    quality={75}
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="svc-photo"
                    style={{ objectPosition: service.imagePosition }}
                  />
                </div>
                <span className="svc-scan" aria-hidden="true" />
                <span className="svc-corners" aria-hidden="true" />
                <ul className="svc-pins">
                  {service.pins.map((pin) => (
                    <li
                      key={pin.label}
                      className={Number.parseFloat(pin.left) > 52 ? "is-end" : undefined}
                      style={{ top: pin.top, left: pin.left }}
                    >
                      <i />
                      <span>{pin.label}</span>
                    </li>
                  ))}
                </ul>
                <div className="svc-caption">
                  <p className="svc-count">
                    {service.code}
                    <span> / {String(services.length).padStart(2, "0")}</span>
                  </p>
                  <h3>{service.title}</h3>
                </div>
              </div>
              <div className="svc-device-meta">
                {service.facts.map((fact) => (
                  <p key={fact.label}>
                    <small>{fact.label}</small>
                    <strong>{fact.value}</strong>
                  </p>
                ))}
                <div className="svc-device-nav">
                  <button type="button" aria-label="Service précédent" onClick={() => show(active - 1)}>
                    <Chevron direction="up" />
                  </button>
                  <button type="button" aria-label="Service suivant" onClick={() => show(active + 1)}>
                    <Chevron direction="down" />
                  </button>
                </div>
              </div>
            </article>
          </div>

          <div className="svc-list">
            {services.map((item, index) => {
              const ItemIcon = icons[index] ?? ConsultIcon;
              const open = index === active;
              return (
                <article
                  key={item.id}
                  id={item.id}
                  data-index={index}
                  ref={(node) => {
                    cards.current[index] = node;
                  }}
                  className={open ? "svc-card is-open" : "svc-card"}
                  aria-current={open ? "true" : undefined}
                  onClick={() => {
                    lock.current = performance.now() + 800;
                    activate(index);
                  }}
                >
                  <header className="svc-card-top">
                    <span className="svc-card-code">ALM-{item.code}</span>
                    {open ? <span className="svc-card-kicker">{item.kicker}</span> : null}
                  </header>
                  <div className="svc-card-main">
                    <span className="svc-card-icon" aria-hidden="true">
                      <ItemIcon />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{open ? item.text : item.summary}</p>
                    </div>
                  </div>
                  {open ? (
                    <>
                      <ul className="svc-tags">
                        {item.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      <footer className="svc-card-foot">
                        {item.facts.slice(0, 2).map((fact) => (
                          <p key={fact.label}>
                            <small>{fact.label}</small>
                            <strong>{fact.value}</strong>
                          </p>
                        ))}
                        <span className="svc-barcode" aria-hidden="true">
                          {barcode.map((width, bar) => (
                            <i key={bar} style={{ width }} />
                          ))}
                        </span>
                        <a
                          href={
                            item.id === "conseil-expertise"
                              ? "/conseil-expertise"
                              : item.id === "formation-audit"
                                ? "/formation-audit"
                                : item.id === "sav-maintenance"
                                  ? "/sav-maintenance"
                                  : `/demander-un-devis?besoin=${item.id}&sujet=${encodeURIComponent(item.title)}`
                          }
                          className="svc-go"
                          aria-label={
                            item.id === "conseil-expertise" ||
                            item.id === "formation-audit" ||
                            item.id === "sav-maintenance"
                              ? `Voir ${item.title}`
                              : `Demander un devis — ${item.title}`
                          }
                          onClick={(event) => event.stopPropagation()}
                        >
                          <Arrow />
                        </a>
                      </footer>
                      <span className="svc-stamp" aria-hidden="true">
                        <b>ALM</b>
                        <small>Dakar</small>
                      </span>
                    </>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>

        <aside className="svc-banner">
          <div>
            <p>{servicesCta.kicker}</p>
            <h3>{servicesCta.title}</h3>
          </div>
          <div className="svc-banner-actions">
            <a href={servicesCta.href} className="svc-banner-btn">
              {servicesCta.button}
              <span aria-hidden="true">
                <Arrow />
              </span>
            </a>
            <p>
              {servicesCta.phoneLabel}{" "}
              <a href={servicesCta.phoneHref}>{servicesCta.phone}</a>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

const barcode = ["2px", "1px", "3px", "1px", "2px", "4px", "1px", "2px", "1px", "3px", "2px", "1px", "4px", "1px", "2px", "3px", "1px", "2px"];

function Chevron({ direction }: { direction: "up" | "down" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      {direction === "up" ? <path d="M3.5 10 8 5.5 12.5 10" /> : <path d="M3.5 6 8 10.5 12.5 6" />}
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" />
    </svg>
  );
}

function iconProps(props: SVGProps<SVGSVGElement>): SVGProps<SVGSVGElement> {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    ...props,
  };
}

function ConsultIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps(props)}>
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 2.8v2.2M12 19v2.2M2.8 12H5M19 12h2.2" />
    </svg>
  );
}

function TrainIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps(props)}>
      <path d="M5 16.5 7.2 8.8A2 2 0 0 1 9.1 7.4h5.8a2 2 0 0 1 1.9 1.4L19 16.5" />
      <path d="M4.5 16.5h15" />
      <path d="M8 16.5v2.2M16 16.5v2.2" />
    </svg>
  );
}

function LabIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps(props)}>
      <path d="M9 3.5h6M10 3.5v5.2L6.4 16a3.2 3.2 0 0 0 2.7 4.8h5.8a3.2 3.2 0 0 0 2.7-4.8L14 8.7V3.5" />
      <path d="M8.2 13.5h7.6" />
    </svg>
  );
}

function NetworkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps(props)}>
      <circle cx="12" cy="6" r="2.1" />
      <circle cx="6.2" cy="17" r="2.1" />
      <circle cx="17.8" cy="17" r="2.1" />
      <path d="M11 7.8 7.4 15.1M13 7.8l3.6 7.3M8.4 17h7.2" />
    </svg>
  );
}

function FibreIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps(props)}>
      <path d="M3 12h2.4M5.4 12c1.5-3.2 2.8-3.2 4.3 0s2.8 3.2 4.3 0 2.8-3.2 4.3 0" />
      <circle cx="19.6" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function StockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps(props)}>
      <path d="M3.5 8 12 4l8.5 4L12 12 3.5 8Z" />
      <path d="M3.5 8v8L12 20l8.5-4V8" />
      <path d="M12 12v8" />
    </svg>
  );
}
