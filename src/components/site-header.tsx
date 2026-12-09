"use client";

import { contact, navLinks, type NavItem } from "@/content/nav";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type PointerEvent } from "react";

function setFillOrigin(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--bx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--by", `${event.clientY - rect.top}px`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hash, setHash] = useState("#accueil");
  const searchId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const openFromSearch = useRef(false);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return navLinks;

    return navLinks.flatMap((link) => {
      const parentMatches = link.label.toLowerCase().includes(needle);
      const children = link.children?.filter((child) =>
        child.label.toLowerCase().includes(needle),
      );

      if (parentMatches) return [link];
      if (children && children.length > 0) return [{ ...link, children }];
      return [];
    });
  }, [query]);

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

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    if (openFromSearch.current) searchRef.current?.focus();

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function openMenu(fromSearch = false) {
    openFromSearch.current = fromSearch;
    setMenuOpen(true);
  }

  function closeMenu() {
    setMenuOpen(false);
    setQuery("");
  }

  return (
    <header ref={headerRef} className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative z-50 mx-auto flex w-full max-w-[var(--bx-container)] items-center gap-3 rounded-full bg-white py-3 pr-3 pl-5 shadow-[0_10px_40px_rgba(20,20,20,0.08)] sm:py-4 sm:pr-4 sm:pl-7 md:gap-8">
        <a href="/#accueil" className="shrink-0" onClick={closeMenu}>
          <Image
            src="/logo-mark.png"
            alt="ALM Telecoms"
            width={132}
            height={97}
            priority
            unoptimized
            className="h-14 w-auto sm:h-16"
          />
        </a>

        <nav
          className="hidden min-w-0 flex-1 flex-nowrap items-center justify-center gap-6 min-[1100px]:flex"
          aria-label="Menu principal"
        >
          {navLinks.map((link) => (
            <BarItem key={link.href} link={link} active={isCurrent(link, hash, pathname)} />
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:gap-8">
        <a
          href={`tel:${contact.phones[0].replace(/\s/g, "")}`}
          className="phone-link hidden items-center gap-3 min-[1360px]:flex"
        >
          <span className="phone-ping phone-icon grid size-12 place-items-center rounded-full bg-[#f9f7f2] text-accent">
            <PhoneIcon />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-accent uppercase">
              Ligne d&apos;experts · {contact.hours}
            </span>
            <span className="mt-1 text-[15px] font-semibold tracking-tight text-neutral-950">
              {contact.phones[0]}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Rechercher"
            onClick={() => (menuOpen ? closeMenu() : openMenu(true))}
            className="icon-btn grid size-11 place-items-center rounded-full bg-[#f9f7f2] text-neutral-800 sm:size-12"
          >
            <SearchIcon />
          </button>

          <a
            href="#contact"
            onPointerEnter={setFillOrigin}
            onPointerLeave={setFillOrigin}
            className="fill-btn fill-btn--dark hidden h-12 items-center gap-3 rounded-full py-1 pr-1 pl-5 text-sm font-medium md:flex"
          >
            Demander un devis
            <span className="fill-icon grid size-10 place-items-center rounded-full">
              <ArrowUpRight />
            </span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => (menuOpen ? closeMenu() : openMenu(false))}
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
              className="mx-auto flex min-h-full w-full max-w-[var(--bx-container)] flex-col px-6 pt-28 pb-12 sm:px-8"
            >
              <label htmlFor={searchId} className="sr-only">
                Rechercher une section
              </label>
              <input
                id={searchId}
                ref={searchRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher une section"
                className="w-full border-b border-black/15 bg-transparent py-3 text-lg outline-none placeholder:text-neutral-400"
              />

              <a
                href="#contact"
                onClick={closeMenu}
                onPointerEnter={setFillOrigin}
                onPointerLeave={setFillOrigin}
                className="fill-btn fill-btn--dark mt-6 flex h-12 w-fit items-center gap-3 rounded-full py-1 pr-1 pl-5 text-sm font-medium md:hidden"
              >
                Demander un devis
                <span className="fill-icon grid size-10 place-items-center rounded-full">
                  <ArrowUpRight />
                </span>
              </a>

              <nav className="mt-8 flex flex-col" aria-label="Menu principal">
                {results.length === 0 ? (
                  <p className="text-neutral-500">Aucune section ne correspond.</p>
                ) : (
                  results.map((link, index) => (
                    <MenuEntry
                      key={link.href}
                      link={link}
                      index={index}
                      onNavigate={closeMenu}
                    />
                  ))
                )}
              </nav>

              <div className="mt-auto grid gap-6 pt-12 text-sm text-neutral-600 sm:grid-cols-3">
                <p>{contact.address}</p>
                <p>
                  {contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="block hover:text-neutral-950"
                    >
                      {phone}
                    </a>
                  ))}
                </p>
                <p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-neutral-950"
                  >
                    {contact.email}
                  </a>
                  <span className="mt-1 block">Ouvert {contact.hours}</span>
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

function MenuEntry({
  link,
  index,
  onNavigate,
}: {
  link: NavItem;
  index: number;
  onNavigate: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.04 * index, duration: 0.25 }}
      className="border-b border-black/8 py-3"
    >
      <a
        href={link.href}
        onClick={onNavigate}
        className="group flex items-baseline gap-4"
      >
        <span className="font-mono text-xs text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-3xl font-semibold tracking-tight text-neutral-950 transition-colors group-hover:text-accent sm:text-4xl">
          {link.label}
        </span>
      </a>
      {link.children ? (
        <ul className="mt-2 ml-12 flex flex-col gap-1">
          {link.children.map((child) => (
            <li key={child.href}>
              <a
                href={child.href}
                onClick={onNavigate}
                className="text-lg text-neutral-600 transition-colors hover:text-accent"
              >
                {child.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </motion.div>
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
