"use client";

import { contact, socials } from "@/content/nav";
import { projectsIntroByLocale } from "@/content/projects";
import { useLocale, useLocalized } from "@/lib/locale";
import { isOfficeOpen } from "@/lib/office-hours";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const columnsByLocale = {
  fr: [
    {
      title: "Services",
      links: [
        { href: "/conseil-expertise", label: "Conseil et expertise" },
        { href: "/formation-audit", label: "Formation et audit" },
        { href: "/sav-maintenance", label: "SAV et maintenance" },
        { href: "/#fiber-store", label: "Fiber Store", badge: "Stock" },
      ],
    },
    {
      title: "Entreprise",
      links: [
        { href: "/#a-propos", label: "À propos" },
        { href: "/#projets", label: "Projets" },
        { href: "/#equipe", label: "Équipe" },
      ],
    },
    {
      title: "Ressources",
      links: [
        { href: "/#blog", label: "Blog" },
        { href: "/demander-un-devis", label: "Demander un devis", badge: "Devis" },
        { href: `mailto:${contact.email}`, label: "Écrire au bureau" },
        { href: "/#accueil", label: "Retour à l'accueil" },
      ],
    },
  ],
  en: [
    {
      title: "Services",
      links: [
        { href: "/conseil-expertise", label: "Consulting & expertise" },
        { href: "/formation-audit", label: "Training & audit" },
        { href: "/sav-maintenance", label: "After-sales & maintenance" },
        { href: "/#fiber-store", label: "Fiber Store", badge: "Stock" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/#a-propos", label: "About" },
        { href: "/#projets", label: "Projects" },
        { href: "/#equipe", label: "Team" },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "/#blog", label: "Blog" },
        { href: "/demander-un-devis", label: "Request a quote", badge: "Quote" },
        { href: `mailto:${contact.email}`, label: "Email the office" },
        { href: "/#accueil", label: "Back to home" },
      ],
    },
  ],
} as const;

const coresByLocale = {
  fr: [
    { title: "WBBA", detail: "Membre", color: "#bf471b" },
    { title: "+10 ans", detail: "Expertise", color: "#ffffff" },
    { title: "1 000", detail: "Références", color: "#f6e2d6" },
    { title: "6 pays", detail: "Couverts", color: "#8d3012" },
  ],
  en: [
    { title: "WBBA", detail: "Member", color: "#bf471b" },
    { title: "10+ yrs", detail: "Expertise", color: "#ffffff" },
    { title: "1,000", detail: "References", color: "#f6e2d6" },
    { title: "6 countries", detail: "Covered", color: "#8d3012" },
  ],
} as const;

const rockWord = "ALM-TELECOMS";
const coordsCopy = "14.7167° N, 17.4677° W";

function telHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}

function formatDepth(meters: number) {
  return `−${meters.toFixed(1).replace(".", ",")} m`;
}

export function SiteFooter() {
  const { locale, t } = useLocale();
  const columns = columnsByLocale[locale];
  const cores = coresByLocale[locale];
  const projectsIntro = useLocalized(projectsIntroByLocale);
  const strataRef = useRef<HTMLDivElement>(null);
  const shaftRef = useRef<HTMLDivElement>(null);
  const depthRef = useRef<HTMLElement>(null);
  const dugRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    const syncOffice = () => setOpen(isOfficeOpen());
    const frame = requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
      syncOffice();
    });
    const timer = window.setInterval(syncOffice, 30_000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const strata = strataRef.current;
    const shaft = shaftRef.current;
    if (!strata || !shaft) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stopTimer = 0;

    const update = () => {
      const line = shaft.querySelector<HTMLElement>(".alm-depth");
      const rect = (line ?? strata).getBoundingClientRect();
      const pageBottom = document.documentElement.scrollHeight;
      const lineTopDoc = window.scrollY + rect.top;
      const startScroll = Math.max(0, lineTopDoc - window.innerHeight * 0.62);
      const endScroll = Math.max(startScroll + 1, pageBottom - window.innerHeight);
      const drill = Math.min(1, Math.max(0, (window.scrollY - startScroll) / (endScroll - startScroll)));
      const traveled = 28 + drill * Math.max(rect.height - 28, 1);
      shaft.style.setProperty("--drill", drill.toFixed(4));
      if (depthRef.current) depthRef.current.textContent = formatDepth(drill * 18);
      if (dugRef.current) {
        const dug = Math.max(1, Math.round(window.scrollY / 75));
        dugRef.current.textContent = `Vous avez creusé ${dug} m pour arriver ici.`;
      }
      const bitY = rect.top + traveled;
      strata.querySelectorAll<HTMLElement>(".alm-stratum").forEach((layer) => {
        const layerRect = layer.getBoundingClientRect();
        layer.classList.toggle("is-hit", bitY >= layerRect.top - 8 && bitY < layerRect.bottom);
      });
      if (!reduced) {
        shaft.classList.add("is-drilling");
        window.clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => shaft.classList.remove("is-drilling"), 160);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.clearTimeout(stopTimer);
    };
  }, []);

  async function copyCoords() {
    try {
      await navigator.clipboard.writeText(coordsCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer id="contact" className="alm-foot">
      <div className="alm-shaft" ref={shaftRef}>
      <div className="alm-ground">
        <div className="alm-foot-wrap">
          <span className="alm-ground-level">± 0,00 m · Niveau du sol</span>
          <span className="alm-ground-bh">Forage BH-01 · Siège ALM · Dakar</span>
        </div>
      </div>

      <div className="alm-strata" ref={strataRef}>
        <section className="alm-stratum is-a is-hit" aria-label="Navigation du site">
          <div className="alm-foot-wrap alm-stratum-inner">
            <header className="alm-stratum-tag">
              <b>A</b>
              <span>Terrain aménagé</span>
              <small>−0,0 → −1,5 m</small>
            </header>

            <div className="alm-foot-brand">
              <Link className="alm-foot-logo" href="/#accueil" aria-label="ALM Telecoms, accueil">
                <Image src="/logo-mark-light.png" alt="" width={132} height={97} />
              </Link>
              <p>
                {t(
                  "Conseil, formation et maintenance des réseaux fibre, pour les liens qui portent le trafic. Depuis Dakar.",
                  "Consulting, training and fibre network maintenance for the links that carry traffic. From Dakar.",
                )}
              </p>
            </div>

            <nav className="alm-foot-cols" aria-label={t("Pied de page", "Footer")}>
              {columns.map((column) => (
                <div className="alm-foot-col" key={column.title}>
                  <h3>{column.title}</h3>
                  <ul>
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a href={link.href}>
                          {link.label}
                          {"badge" in link && link.badge ? <em>{link.badge}</em> : null}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </section>

        <section className="alm-stratum is-b" id="bureau" aria-label={t("Coordonnées", "Contact details")}>
          <svg className="alm-seam" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 40V22c80-10 150 8 240-2s170-16 260-6 150 14 250 2 180-18 280-8 150 14 230 4 120-10 180-4v32z" />
          </svg>
          <div className="alm-foot-wrap alm-stratum-inner">
            <header className="alm-stratum-tag">
              <b>B</b>
              <span>{t("Bureau Dakar", "Dakar office")}</span>
              <small>−1,5 → −6,0 m</small>
            </header>

            <div className="alm-office">
              <div className="alm-office-main">
                <span className="alm-office-label">{t("Bureau", "Office")}</span>
                <a className="alm-office-phone" href={telHref(contact.phones[0])}>
                  {contact.phones[0]}
                </a>
                <a className="alm-office-mail" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                <a className="alm-office-alt" href={telHref(contact.phones[1])}>
                  {contact.phones[1]}
                </a>
              </div>

              <address className="alm-office-addr">
                <span className="alm-office-label">{t("Passez nous voir", "Come see us")}</span>
                Zone B lot 127
                <br />
                {t("en face ENA", "facing ENA")}
                <br />
                {t("Dakar, Sénégal", "Dakar, Senegal")}
                <button
                  className="alm-coords"
                  type="button"
                  onClick={copyCoords}
                  aria-label={t(
                    `Copier les coordonnées ${projectsIntro.coords}`,
                    `Copy coordinates ${projectsIntro.coords}`,
                  )}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{copied ? t("Copié", "Copied") : projectsIntro.coords}</span>
                </button>
              </address>

              <div className="alm-office-hours">
                <span className="alm-office-label">{t("Horaires", "Hours")}</span>
                <span className={`alm-hours-pill${open ? " is-open" : ""}`}>
                  <i />
                  <span>
                    {open === null
                      ? contact.hours
                      : open
                        ? t("Ouvert", "Open")
                        : t("Fermé", "Closed")}
                  </span>
                </span>
                <span>{contact.hours}</span>
              </div>
            </div>

            <ul className="alm-cores" aria-label={t("Repères ALM Telecoms", "ALM Telecoms landmarks")}>
              {cores.map((core) => (
                <li className="alm-core" key={core.title} style={{ "--c": core.color } as CSSProperties}>
                  <span className="alm-core-tube" aria-hidden="true" />
                  <b>{core.title}</b>
                  <small>{core.detail}</small>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="alm-stratum is-c" aria-label="ALM Telecoms">
          <svg className="alm-seam" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 40V14l90 10 110-16 140 14 120-8 160 12 100-18 150 16 130-6 140 10 120-14 180 12v24z" />
          </svg>
          <div className="alm-foot-wrap alm-stratum-inner">
            <header className="alm-stratum-tag">
              <b>C</b>
              <span>{t("Socle", "Base")}</span>
              <small>−6,0 m ↓</small>
            </header>
            <p className="alm-rock-note">
              {t("Plus de 10 ans d'expertise · 1 000 références", "10+ years of expertise · 1,000 references")}
            </p>
            <p className="alm-rock" key={rockWord} role="img" aria-label={rockWord}>
              {rockWord.split("").map((letter, index) => (
                <span key={`${rockWord}-${index}`} style={{ "--i": index } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </p>
          </div>
        </section>
      </div>

      <div className="alm-base">
        <div className="alm-foot-wrap alm-base-inner">
          <p>
            <span>© {year ?? ""}</span>
            <strong>M.DIAO</strong>
            <span>ALM Telecoms</span>
          </p>
          <ul className="alm-base-links">
            <li><Link href="/#accueil">Accueil</Link></li>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#projets">Projets</Link></li>
            <li><a href="#bureau">Bureau</a></li>
          </ul>
          <div className="alm-base-end">
          <div className="alm-base-social" role="group" aria-label="Réseaux sociaux">
            {socials.map((item) => {
              const icon = <SocialIcon id={item.id} />;
              return item.href ? (
                <a key={item.id} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
                  {icon}
                </a>
              ) : (
                <span key={item.id} role="img" aria-label={item.label} title={item.label}>
                  {icon}
                </span>
              );
            })}
          </div>
          <Link className="alm-surface" href="/#accueil">
            <span>
              <small ref={dugRef}>Remonter le forage</small>
              <b>Retour à la surface</b>
            </span>
            <span className="alm-surface-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </span>
          </Link>
          </div>
        </div>
      </div>
      <div className="alm-depth" aria-hidden="true">
        <span className="alm-depth-track" />
        <span className="alm-depth-bore" />
        <span className="alm-depth-bit">
          <svg viewBox="0 0 24 40">
            <path d="M5 0h14v14H5z" className="is-fill" />
            <path d="M5 14h14l-3 6 3 6-3 6-4 8-4-8-3-6 3-6-3-6z" />
            <path d="M8 20h8M9 26h6M10 32h4" />
          </svg>
          <b ref={depthRef}>−0,0 m</b>
        </span>
      </div>
      </div>
    </footer>
  );
}

function SocialIcon({ id }: { id: (typeof socials)[number]["id"] }) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.6c0-.3.3-.6.6-.6z" className="is-fill" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" className="is-fill" />
      </svg>
    );
  }
  if (id === "x") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4h4.5L20 20h-4.5zM19.5 4l-6.6 7.4M4.6 20l6.6-7.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}
