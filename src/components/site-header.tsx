"use client";

import { LanguageToggle } from "@/components/language-toggle";
import { contact, menuTrades, navLinks, type NavItem } from "@/content/nav";
import { useLocale } from "@/lib/locale";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

function setFillOrigin(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--bx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--by", `${event.clientY - rect.top}px`);
}

const tradeCopy = {
  conseil: {
    label: ["Conseil et expertise", "Consulting & expertise"],
    text: [
      "De l’étude au choix d’architecture, jusqu’à l’installation des liens fibre.",
      "From the study and architecture choice through to fibre link installation.",
    ],
    place: ["Zone B, Dakar", "Zone B, Dakar"],
  },
  formation: {
    label: ["Formation et audit", "Training & audit"],
    text: [
      "Des programmes pour l’installation, les tests et la maintenance, avec un support pour vos équipes.",
      "Programs for installation, testing and maintenance, with support for your teams.",
    ],
    place: ["Zone B ou sur site", "Zone B or on site"],
  },
  sav: {
    label: ["SAV et maintenance", "After-sales & maintenance"],
    text: [
      "Vérification et entretien des équipements, pour garder les performances.",
      "Equipment checks and upkeep to keep performance on track.",
    ],
    place: ["Laboratoire, Dakar", "Lab, Dakar"],
  },
  store: {
    label: ["Fiber Store", "Fiber Store"],
    text: [
      "Câbles, coffrets, baies, mesure et soudure. Plus de 1 000 références en stock.",
      "Cables, cabinets, racks, test and splicing. Over 1,000 references in stock.",
    ],
    place: ["France et Sénégal", "France and Senegal"],
  },
} as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tradeId, setTradeId] = useState<(typeof menuTrades)[number]["id"]>(menuTrades[0].id);
  const [hash, setHash] = useState("#accueil");
  const headerRef = useRef<HTMLElement>(null);
  const trade = menuTrades.find((item) => item.id === tradeId) ?? menuTrades[0];
  const tradeI18n = tradeCopy[trade.id];
  const langIndex = locale === "en" ? 1 : 0;

  const links = useMemo(
    () =>
      navLinks.map((link) => {
        if (link.href === "/#accueil") return { ...link, label: t("Accueil", "Home") };
        if (link.href === "/#services") {
          return {
            ...link,
            label: t("Services", "Services"),
            children: link.children?.map((child) => {
              if (child.href === "/conseil-expertise") {
                return { ...child, label: t("Conseil et Expertise", "Consulting & Expertise") };
              }
              if (child.href === "/formation-audit") {
                return { ...child, label: t("Formation et Audit", "Training & Audit") };
              }
              if (child.href === "/sav-maintenance") {
                return { ...child, label: t("SAV et Maintenance", "After-sales & Maintenance") };
              }
              return child;
            }),
          };
        }
        if (link.href === "/blog") return { ...link, label: t("Blog", "Blog") };
        return link;
      }),
    [t],
  );

  useEffect(() => {
    const header = headerRef.current;
    const section = document.getElementById("services");
    if (!header || !section) return;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const servicesInside = rect.top <= 160 && rect.bottom > 180;
      const terrain = document.getElementById("terrain")?.getBoundingClientRect();
      const reelInside = !!terrain && terrain.top < window.innerHeight * 0.5 && terrain.bottom > 100;
      const equipe = document.getElementById("equipe")?.getBoundingClientRect();
      const teamInside = !!equipe && equipe.top <= 160 && equipe.bottom > 180;
      const inside = servicesInside || reelInside || teamInside;
      header.classList.toggle("is-away", inside);
      if (inside) setMenuOpen(false);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const read = () => {
      const value = window.location.hash;
      setHash(value === "" || value === "#" ? "#accueil" : value);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function openMenu() {
    setTradeId(menuTrades[0].id);
    setMenuOpen(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function moveTrade(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const next = menuTrades[event.key === "ArrowDown" ? index + 1 : index - 1];
    if (!next) return;
    setTradeId(next.id);
    document.getElementById(`trade-${next.id}`)?.focus();
  }

  return (
    <header ref={headerRef} className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative z-50 mx-auto flex w-full max-w-[var(--bx-container)] items-center gap-3 rounded-full bg-white py-3 pr-3 pl-5 shadow-[0_10px_40px_rgba(20,20,20,0.08)] sm:py-4 sm:pr-4 sm:pl-7 md:gap-8">
        <Link href="/#accueil" className="shrink-0" onClick={closeMenu}>
          <Image
            src="/logo-mark.png"
            alt="ALM Telecoms"
            width={132}
            height={97}
            priority
            unoptimized
            className="h-14 w-auto sm:h-16"
          />
        </Link>

        <nav
          className="hidden min-w-0 flex-1 flex-nowrap items-center justify-center gap-6 min-[1100px]:flex"
          aria-label={t("Menu principal", "Main menu")}
        >
          {links.map((link) => (
            <BarItem key={link.href} link={link} active={isCurrent(link, hash, pathname)} />
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:gap-8">
        <a
          href={`tel:${contact.phones[0].replace(/\s/g, "")}`}
          aria-label={t(`Appeler ${contact.phones[0]}`, `Call ${contact.phones[0]}`)}
          className="phone-link hidden items-center min-[1360px]:flex"
        >
          <span className="phone-ping phone-icon grid size-12 place-items-center rounded-full bg-[#f9f7f2] text-accent">
            <PhoneIcon />
          </span>
        </a>

        <div className="flex items-center gap-2">
          <LanguageToggle />

          <button
            type="button"
            aria-label={t("Rechercher", "Search")}
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
            className="icon-btn grid size-11 place-items-center rounded-full bg-[#f9f7f2] text-neutral-800 sm:size-12"
          >
            <SearchIcon />
          </button>

          <a
            href="/demander-un-devis"
            onPointerEnter={setFillOrigin}
            onPointerLeave={setFillOrigin}
            className="fill-btn fill-btn--dark hidden h-12 items-center gap-3 rounded-full py-1 pr-1 pl-5 text-sm font-medium md:flex"
          >
            {t("Demander un devis", "Request a quote")}
            <span className="fill-icon grid size-10 place-items-center rounded-full">
              <ArrowUpRight />
            </span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? t("Fermer le menu", "Close menu") : t("Ouvrir le menu", "Open menu")}
            aria-expanded={menuOpen}
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
            className="menu-btn grid size-11 place-items-center rounded-full bg-neutral-950 text-white sm:size-12"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-background"
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="mx-auto flex min-h-full w-full max-w-[var(--bx-container)] flex-col px-6 pt-32 pb-12 sm:px-8 sm:pt-36"
            >
              <div className="grid items-center gap-10 min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(260px,0.85fr)] min-[900px]:gap-16">
                <nav className="flex flex-col" aria-label={t("Métiers", "Services")}>
                  {menuTrades.map((item, index) => {
                    const on = item.id === trade.id;
                    const copy = tradeCopy[item.id];
                    return (
                      <button
                        key={item.id}
                        id={`trade-${item.id}`}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setTradeId(item.id)}
                        onPointerEnter={() => setTradeId(item.id)}
                        onFocus={() => setTradeId(item.id)}
                        onKeyDown={(event) => moveTrade(event, index)}
                        className="group flex items-baseline gap-4 border-b border-black/10 py-4 text-left"
                      >
                        <span className="font-mono text-xs text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`text-3xl font-semibold tracking-tight transition-colors sm:text-4xl ${on ? "text-accent" : "text-neutral-950 group-hover:text-accent"}`}
                        >
                          {copy.label[langIndex]}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${trade.id}-${locale}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-3xl bg-white p-7 sm:p-9"
                  >
                    <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
                      {tradeI18n.place[langIndex]}
                    </p>
                    <p className="mt-4 text-xl leading-snug font-semibold tracking-tight text-neutral-950 sm:text-2xl">
                      {tradeI18n.text[langIndex]}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <a
                        href={`/demander-un-devis?besoin=${trade.id}`}
                        onClick={closeMenu}
                        onPointerEnter={setFillOrigin}
                        onPointerLeave={setFillOrigin}
                        className="fill-btn fill-btn--dark inline-flex h-12 items-center gap-3 rounded-full py-1 pr-1 pl-5 text-sm font-medium"
                      >
                        {t("Demander un devis", "Request a quote")}
                        <span className="fill-icon grid size-10 place-items-center rounded-full">
                          <ArrowUpRight />
                        </span>
                      </a>
                      <a
                        href={trade.href}
                        onClick={closeMenu}
                        className="text-sm font-semibold text-neutral-950 underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                      >
                        {t("Voir le détail", "View details")}
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-8 border-t border-black/10 pt-8 text-sm text-neutral-600">
                <div>
                  <p className="flex gap-5 font-semibold text-neutral-950">
                    <Link href="/#accueil" onClick={closeMenu} className="hover:text-accent">
                      {t("Accueil", "Home")}
                    </Link>
                    <Link href="/#blog" onClick={closeMenu} className="hover:text-accent">
                      Blog
                    </Link>
                  </p>
                  <p className="mt-2 max-w-xs">{contact.address}</p>
                </div>
                <p>
                  {contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="block font-semibold text-neutral-950 hover:text-accent"
                    >
                      {phone}
                    </a>
                  ))}
                  <span className="mt-1 block">
                    {t("Ouvert", "Open")} {contact.hours}
                  </span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function isCurrent(link: NavItem, hash: string, pathname: string) {
  if (matches(link.href, hash, pathname)) return true;
  return link.children?.some((child) => matches(child.href, hash, pathname)) ?? false;
}

function matches(href: string, hash: string, pathname: string) {
  if (!href.includes("#")) return href === pathname;
  const target = href.slice(href.indexOf("#"));
  return target === hash && pathname === "/";
}

function BarItem({ link, active }: { link: NavItem; active: boolean }) {
  const className = `nav-link shrink-0 whitespace-nowrap text-[14px] font-semibold tracking-[-0.01em] text-neutral-900${active ? " is-active" : ""}`;

  if (!link.children) {
    return (
      <a href={link.href} className={className} aria-current={active ? "page" : undefined}>
        {link.label}
      </a>
    );
  }

  return (
    <div className="group relative">
      <a
        href={link.href}
        className={`${className} inline-flex items-center gap-1`}
        aria-haspopup="true"
        aria-current={active ? "page" : undefined}
      >
        {link.label}
        <Chevron />
      </a>
      <div className="invisible absolute top-full left-1/2 z-50 w-60 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="rounded-2xl bg-white p-2 shadow-[0_16px_40px_rgba(20,20,20,0.12)]">
          {link.children.map((child) => (
            <li key={child.href}>
              <a
                href={child.href}
                className="sub-link block rounded-xl px-3 py-2.5 text-[15px] font-semibold text-neutral-700"
              >
                {child.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-chevron size-3.5">
      <path
        d="M6 9l6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
      <path
        fill="currentColor"
        d="M7.2 2.8c.4-.4 1-.5 1.5-.3l2.2.9c.6.2.9.8.8 1.4l-.4 2.3a1.2 1.2 0 0 1-.7 1l-1.5.6a12.2 12.2 0 0 0 6 6l.6-1.5c.2-.4.6-.7 1-.7l2.3-.4c.6-.1 1.2.2 1.4.8l.9 2.2c.2.5.1 1.1-.3 1.5l-1.4 1.4c-.5.5-1.2.8-1.9.7C11.4 18.2 5.8 12.6 5.3 6.1c-.1-.7.2-1.4.7-1.9L7.2 2.8Z"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
      <circle cx="11" cy="11" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <path d="M16 16.5L20 20.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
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

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-[18px]">
      <motion.span
        className="absolute left-0 h-[1.5px] w-full rounded-full bg-white"
        animate={open ? { top: 7, rotate: 45 } : { top: 1, rotate: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="burger-mid absolute top-[7px] left-0 h-[1.5px] rounded-full bg-white"
        animate={open ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="absolute left-0 h-[1.5px] w-full rounded-full bg-white"
        animate={open ? { top: 7, rotate: -45 } : { top: 13, rotate: 0 }}
        transition={{ duration: 0.2 }}
      />
    </span>
  );
}
