"use client";

import {
  devisChannels,
  devisCover,
  devisFaq,
  devisFaqs,
  devisFlags,
  devisHero,
  devisJobs,
  devisNext,
  devisOffice,
  devisPlaces,
  devisScopes,
  devisSites,
  devisSos,
  devisStageTitle,
  devisSteps,
  devisTimings,
  devisVias,
} from "@/content/devis";
import { contact } from "@/content/nav";
import { dakarClock, isOfficeOpen } from "@/lib/office-hours";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent } from "react";

const DEVIS_REVEAL =
  ".dv__head, .dv-form, .dv-ticket, .dv-cover__copy, .dv-map, .dv-sos__grid > *, .dv-faq__intro, .dv-q, .dv-faq__stuck";

type JobId = (typeof devisJobs)[number]["id"];
type SiteId = (typeof devisSites)[number]["id"];
type TimingId = (typeof devisTimings)[number]["id"];
type ScopeId = (typeof devisScopes)[number]["id"];
type FlagId = (typeof devisFlags)[number]["id"];
type ViaId = (typeof devisVias)[number]["id"];

const jobAliases: Record<string, JobId> = {
  conseil: "conseil",
  "conseil-expertise": "conseil",
  formation: "formation",
  "formation-audit": "formation",
  sav: "sav",
  "sav-maintenance": "sav",
  store: "store",
  "fourniture-equipements": "store",
  other: "other",
  "reseaux-fttx": "other",
  "transmission-optique": "other",
};

function setFillOrigin(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--bx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--by", `${event.clientY - rect.top}px`);
}

function labelOf<T extends { id: string; label?: string; title?: string }>(
  items: readonly T[],
  id: string | null,
) {
  const item = items.find((entry) => entry.id === id);
  return item?.label ?? item?.title ?? "—";
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CoverMap({
  active,
  onPick,
}: {
  active: (typeof devisPlaces)[number]["id"];
  onPick: (id: (typeof devisPlaces)[number]["id"]) => void;
}) {
  return (
    <div className="dv-map">
      <div className="dv-map__sheet">
        <svg className="dv-map__svg" viewBox="0 0 720 500" aria-hidden="true">
          <g className={active === "dakar" ? "dv-map__rings is-on" : "dv-map__rings"}>
            <ellipse cx="360" cy="236" rx="400" ry="286" />
            <ellipse cx="360" cy="236" rx="286" ry="206" />
            <ellipse cx="360" cy="236" rx="186" ry="134" />
            <ellipse cx="360" cy="236" rx="104" ry="76" />
            <circle className="dv-map__glow" cx="360" cy="252" r="26" />
            <text className="is-range" x="478" y="228">1 h</text>
            <text className="is-range" x="560" y="188">1 j</text>
            <text className="is-range" x="640" y="150">6 pays</text>
          </g>
          <g className={active === "france" ? "dv-map__rings is-on" : "dv-map__rings"}>
            <ellipse cx="173" cy="170" rx="400" ry="286" />
            <ellipse cx="173" cy="170" rx="286" ry="206" />
            <ellipse cx="173" cy="170" rx="186" ry="134" />
            <ellipse cx="173" cy="170" rx="104" ry="76" />
            <text className="is-range" x="286" y="162">1 h</text>
            <text className="is-range" x="368" y="122">1 j</text>
            <text className="is-range" x="448" y="84">6 pays</text>
          </g>
          <path
            className="dv-map__road"
            d="M-24 312 C 90 274, 170 348, 280 308 S 450 262, 560 318 S 660 286, 748 312"
          />
          <path
            className="dv-map__lane"
            d="M-24 312 C 90 274, 170 348, 280 308 S 450 262, 560 318 S 660 286, 748 312"
          />
          <g className="dv-map__tags">
            <text x="150" y="86">TH</text>
            <text x="248" y="64">RF</text>
            <text x="360" y="52">ML</text>
            <text x="470" y="70">GN</text>
            <text x="575" y="108">DB</text>
            <text x="78" y="168">SL</text>
            <text x="188" y="150">GM</text>
            <text x="470" y="158">TB</text>
            <text x="600" y="186">CI</text>
            <text x="64" y="268">LG</text>
            <text x="250" y="188">MT</text>
            <text x="470" y="250">PK</text>
            <text x="150" y="400">ZG</text>
            <text x="255" y="438">SN</text>
            <text x="370" y="456">KL</text>
            <text x="490" y="420">BF</text>
            <text x="590" y="360">KD</text>
            <text x="250" y="360">FT</text>
            <text x="500" y="330">MB</text>
          </g>
        </svg>
        <button
          type="button"
          className={`dv-map__pin is-hq${active === "dakar" ? " is-on" : ""}`}
          style={{ left: "50%", top: "47.2%" }}
          aria-label="Bureau Zone B, Dakar"
          aria-pressed={active === "dakar"}
          onClick={() => onPick("dakar")}
        >
          DK
        </button>
        <button
          type="button"
          className={`dv-map__pin${active === "france" ? " is-on" : ""}`}
          style={{ left: "24%", top: "34%" }}
          aria-label="Stock France"
          aria-pressed={active === "france"}
          onClick={() => onPick("france")}
        >
          FR
        </button>
      </div>
      <ul className="dv-map__key">
        <li>
          <i className="is-pin" aria-hidden="true" />
          Base
        </li>
        <li>
          <i className="is-ring" aria-hidden="true" />
          Rayon
        </li>
        <li>
          <i className="is-route" aria-hidden="true" />
          Liaison stock
        </li>
      </ul>
    </div>
  );
}

function HazardTape({ text, reverse = false }: { text: string; reverse?: boolean }) {
  const line = text.repeat(8);
  return (
    <p className={reverse ? "dv-tape is-rev" : "dv-tape"} aria-hidden="true">
      <span className="dv-tape__track">
        <span>{line}</span>
        <span>{line}</span>
      </span>
    </p>
  );
}

function SlipBarcode() {
  const widths = [2, 1, 3, 1, 1, 2, 1, 4, 1, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2, 1];
  let x = 0;
  const bars = widths.map((width, index) => {
    const bar = <rect key={index} x={x} y="0" width={width} height="36" fill="#141414" />;
    x += width + (index % 3 === 0 ? 2.2 : 1.1);
    return bar;
  });
  return (
    <svg className="dv-slip__code" viewBox="0 0 72 36" aria-hidden="true">
      {bars}
    </svg>
  );
}

function JobIcon({ id }: { id: JobId }) {
  if (id === "conseil") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    );
  }
  if (id === "formation") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 10 12 6l8 4-8 4-8-4Z" />
        <path d="M8 12.5V16c1.2 1 2.8 1.6 4 1.6s2.8-.6 4-1.6v-3.5" />
      </svg>
    );
  }
  if (id === "sav") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="7" />
        <path d="M12 9v4M12 16h.01" />
      </svg>
    );
  }
  if (id === "store") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 8h16l-1.2 11H5.2L4 8Z" />
        <path d="M8 8V6.5A4 4 0 0 1 12 3a4 4 0 0 1 4 3.5V8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8V14" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function DevisFaq() {
  const filters = devisFaq.filters;
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<(typeof filters)[number]["id"]>("all");
  const [open, setOpen] = useState<string>(devisFaqs[0].q);

  const items = useMemo(() => {
    const needle = fold(query.trim());
    return devisFaqs
      .map((item, index) => ({ ...item, n: index + 1 }))
      .filter(
        (item) =>
          (tag === "all" || item.tag === tag) &&
          (!needle || fold(`${item.q} ${item.a}`).includes(needle)),
      );
  }, [query, tag]);

  const openId = !open || items.some((item) => item.q === open) ? open : (items[0]?.q ?? "");
  const countLabel = `${items.length} ${items.length > 1 ? "réponses" : "réponse"}`;

  return (
    <section className="dv-faq" aria-labelledby="devis-faq-title">
      <div className="dv__container dv-faq__layout">
        <div className="dv-faq__intro" suppressHydrationWarning>
          <div className="dv-faq__kicker">
            <p className="dv-faq__pill">
              <i aria-hidden="true" />
              {devisFaq.kicker}
            </p>
            <p className="dv-faq__index">
              <i aria-hidden="true" />
              {devisFaq.index}
            </p>
          </div>
          <h2 id="devis-faq-title" className="dv-faq__title">
            {devisFaq.title}
            <em>{devisFaq.accent}</em>
          </h2>
          <div className="dv-faq__search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16.5 20 20.5" />
            </svg>
            <input
              type="search"
              value={query}
              placeholder={devisFaq.search}
              aria-label={devisFaq.search}
              data-form-type="other"
              suppressHydrationWarning
              onChange={(event) => setQuery(event.target.value)}
            />
            <span className="dv-faq__count">{countLabel}</span>
          </div>
          <div className="dv-faq__filters" role="group" aria-label="Filtrer les questions">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={tag === filter.id ? "is-on" : undefined}
                aria-pressed={tag === filter.id}
                suppressHydrationWarning
                onClick={() => setTag(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="dv-faq__list">
          {items.map((item) => (
            <details
              key={item.q}
              className="dv-q"
              open={openId === item.q}
              onToggle={(event) => {
                if (event.currentTarget.open) setOpen(item.q);
                else setOpen((current) => (current === item.q ? "" : current));
              }}
            >
              <summary>
                <span className="dv-q__no">Q{item.n}</span>
                <span className="dv-q__ask">{item.q}</span>
                <i className="dv-q__mark" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
          {items.length === 0 ? <p className="dv-faq__empty">{devisFaq.empty}</p> : null}
        </div>

        <aside className="dv-faq__stuck">
          <h3>{devisFaq.stuckTitle}</h3>
          <p>{devisFaq.stuckText}</p>
          <a href="#bureau">
            {devisFaq.stuckLink}
            <span aria-hidden="true">↑</span>
          </a>
        </aside>
      </div>
    </section>
  );
}

export function DevisPage() {
  const pageRef = useRef<HTMLElement>(null);
  useScrollReveal(pageRef, DEVIS_REVEAL);
  const params = useSearchParams();
  const besoin = params.get("besoin") ?? "";
  const sujet = params.get("sujet") ?? "";
  const phone = contact.phones[0];
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  const whatsapp = "https://wa.me/221788432257";

  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [ticket, setTicket] = useState("AL-DV-·····");
  const [today, setToday] = useState("—");

  const [job, setJob] = useState<JobId | null>(jobAliases[besoin] ?? null);
  const [jobQuery, setJobQuery] = useState(besoin);
  const [site, setSite] = useState<SiteId | null>(null);
  const [sites, setSites] = useState(1);
  const [place, setPlace] = useState("");
  const [timing, setTiming] = useState<TimingId | null>(null);
  const [scope, setScope] = useState<ScopeId | null>(null);
  const [flags, setFlags] = useState<FlagId[]>([]);
  const [notes, setNotes] = useState(sujet);
  const [noteQuery, setNoteQuery] = useState(sujet);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [via, setVia] = useState<ViaId>("call");
  const [consent, setConsent] = useState(false);
  const [channel, setChannel] = useState(0);
  const [zone, setZone] = useState("");
  const [zoneNote, setZoneNote] = useState("");
  const [placeId, setPlaceId] = useState<(typeof devisPlaces)[number]["id"]>("dakar");
  const [openNow, setOpenNow] = useState<boolean | null>(null);
  const [clock, setClock] = useState("—");

  useEffect(() => {
    const stamp = 10000 + Math.floor(Math.random() * 90000);
    const todayLabel = new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date());
    const syncOffice = () => {
      const now = new Date();
      setOpenNow(isOfficeOpen(now));
      setClock(dakarClock(now));
    };
    const frame = requestAnimationFrame(() => {
      setTicket(`AL-DV-${stamp}`);
      setToday(todayLabel);
      syncOffice();
    });
    const timer = window.setInterval(syncOffice, 30_000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, []);

  if (besoin !== jobQuery) {
    setJobQuery(besoin);
    const nextJob = jobAliases[besoin];
    if (nextJob) setJob(nextJob);
  }
  if (sujet !== noteQuery) {
    setNoteQuery(sujet);
    if (sujet) setNotes((current) => current || sujet);
  }

  const scopeIndex = devisScopes.findIndex((item) => item.id === scope);
  const jobLabel = labelOf(devisJobs, job);
  const siteLabel = labelOf(devisSites, site);
  const timingLabel = labelOf(devisTimings, timing);
  const scopeLabel = labelOf(devisScopes, scope);
  const viaLabel = labelOf(devisVias, via);
  const flagLabels = devisFlags.filter((item) => flags.includes(item.id)).map((item) => item.label);

  const filled = [
    job,
    site,
    place.trim(),
    timing,
    scope,
    name.trim(),
    email.includes("@"),
    phoneNumber.trim(),
    consent,
  ].filter(Boolean).length;
  const percent = Math.round((filled / 9) * 100);
  const priority =
    timing === "asap" ? 4 : timing === "month" ? 3 : timing === "quarter" ? 2 : timing === "planning" ? 1 : 0;

  const brief = useMemo(() => {
    return [
      `Demande ${ticket}`,
      `Besoin : ${jobLabel}`,
      `Site : ${site ? `${siteLabel}, ${sites} site${sites > 1 ? "s" : ""}` : "—"}`,
      `Lieu : ${place.trim() || "—"}`,
      `Délai : ${timingLabel}`,
      `Périmètre : ${scopeLabel}`,
      flagLabels.length ? `Précisions : ${flagLabels.join(", ")}` : "",
      notes.trim() ? `Note : ${notes.trim()}` : "",
      `Contact : ${name.trim() || "—"}`,
      company.trim() ? `Société : ${company.trim()}` : "",
      `E-mail : ${email.trim() || "—"}`,
      `Téléphone : ${phoneNumber.trim() || "—"}`,
      `Préférence : ${viaLabel}`,
    ]
      .filter(Boolean)
      .join("\n");
  }, [
    company,
    email,
    flagLabels,
    jobLabel,
    name,
    notes,
    phoneNumber,
    place,
    scopeLabel,
    site,
    siteLabel,
    sites,
    ticket,
    timingLabel,
    viaLabel,
  ]);

  function issueFor(index: number) {
    if (index === 0 && !job) return "Choisissez un besoin pour continuer.";
    if (index === 1 && !site) return "Indiquez le type de site.";
    if (index === 1 && place.trim().length < 2) return "Indiquez le lieu ou le quartier.";
    if (index === 2 && !timing) return "Indiquez le délai.";
    if (index === 2 && !scope) return "Indiquez l’échelle du besoin.";
    if (index === 3 && name.trim().length < 2) return "Indiquez votre nom.";
    if (index === 3 && !/^\S+@\S+\.\S+$/.test(email.trim())) return "Indiquez un e-mail valide.";
    if (index === 3 && phoneNumber.replace(/\D/g, "").length < 6) return "Indiquez un téléphone.";
    if (index === 3 && !consent) return "Cochez l’accord pour être recontacté.";
    return "";
  }

  function goTo(index: number) {
    if (sent || index > reached) return;
    setError("");
    setStep(index);
  }

  function advance() {
    const problem = issueFor(step);
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    setReached((value) => Math.max(value, step + 1));
    setStep((value) => Math.min(3, value + 1));
  }

  function toggleFlag(id: FlagId) {
    setFlags((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = issueFor(3);
    if (problem) {
      setError(problem);
      setStep(3);
      return;
    }
    const subject = `Demande de devis ${ticket} — ${jobLabel}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
    setSent(true);
    setError("");
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const contactLine = [name.trim(), company.trim()].filter(Boolean).join(" · ") || "—";
  const line = devisChannels[channel];
  const linePhone = contact.phones[line.phone] ?? phone;

  function checkZone(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = zone.trim().toLowerCase();
    if (!query) {
      setZoneNote("Indiquez une ville ou un quartier.");
      return;
    }
    if (query.includes("france") || query.includes("paris")) {
      setPlaceId("france");
      setZoneNote("Le stock France se confirme au devis. Le bureau qui répond est à Dakar.");
      return;
    }
    setPlaceId("dakar");
    if (query.includes("dakar") || query.includes("zone")) {
      setZoneNote("Le bureau est à Zone B. L’étude part de là.");
      return;
    }
    setZoneNote("Hors de Dakar, le déplacement se précise avec la demande. Le bureau reste Zone B.");
  }

  return (
    <main ref={pageRef} className="dv-page">
      <section className="dv-office" aria-labelledby="office-title">
        <div className="dv__container dv-office__grid">
          <div className="dv-office__copy">
            <div className="dv__kicker">
              <p className="dv__pill dv__pill--light">
                <i aria-hidden="true" />
                {devisOffice.kicker}
              </p>
              <p className="dv__index dv__index--light">{devisOffice.index}</p>
            </div>
            <h1 id="office-title" className="dv-office__title">
              {devisOffice.title} <em>{devisOffice.accent}</em>
            </h1>
            <p className="dv-office__intro">{devisOffice.intro}</p>
            <ul className="dv-facts">
              {devisOffice.facts.map((fact) => {
                const isBureau = fact.label === "Bureau";
                const value = !isBureau
                  ? fact.value
                  : openNow === null
                    ? fact.value
                    : openNow
                      ? "Ouvert maintenant"
                      : "Fermé";
                return (
                  <li key={fact.label} className={isBureau && openNow ? "is-live" : undefined}>
                    <span>{fact.label}</span>
                    <b>{value}</b>
                  </li>
                );
              })}
            </ul>
            <div className="dv-office__cta">
              <a
                href="#devis"
                className="fill-btn fill-btn--accent inline-flex h-14 items-center gap-3 rounded-full pr-1.5 pl-6 text-sm font-semibold"
                onPointerEnter={setFillOrigin}
                onPointerLeave={setFillOrigin}
              >
                {devisOffice.cta}
                <span className="fill-icon grid size-11 place-items-center rounded-full">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17 17 7M17 7H10M17 7v7" />
                  </svg>
                </span>
              </a>
              <p>
                {devisOffice.or} <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </div>
          </div>

          <aside
            className="dv-set"
            style={{ "--turn": channel } as CSSProperties}
            aria-label="Radio du bureau"
          >
            <span className="dv-set__wave" aria-hidden="true">
              <i />
            </span>
            <span className="dv-set__antenna" aria-hidden="true" />
            <span className="dv-set__knob" aria-hidden="true">
              <i />
              <b />
            </span>
            <div className="dv-set__shell">
              <div className="dv-set__speaker" aria-hidden="true" />
              <div className="dv-set__screen">
                <div className="dv-set__lcd" key={line.id}>
                  <header>
                    <span>CH {line.screen}</span>
                    <svg className="dv-set__sig" viewBox="0 0 48 16" aria-hidden="true">
                      <rect x="0" y="10" width="3" height="5" rx="0.5" />
                      <rect x="5" y="7" width="3" height="8" rx="0.5" />
                      <rect x="10" y="4" width="3" height="11" rx="0.5" />
                      <rect x="15" y="1" width="3" height="14" rx="0.5" />
                      <rect className="dv-set__bat" x="24" y="2.2" width="16" height="11" rx="2" />
                      <rect x="26.4" y="4.4" width="7.4" height="6.6" rx="0.8" />
                      <rect x="40.4" y="5.4" width="2.2" height="4.6" rx="0.6" />
                    </svg>
                  </header>
                  <p className="dv-set__name">{line.label}</p>
                  <p className="dv-set__who">
                    <b>{line.initials}</b>
                    <span>
                      <strong>{line.who}</strong>
                      <small>{line.role}</small>
                    </span>
                  </p>
                  <p className="dv-set__num">{linePhone}</p>
                  <p className="dv-set__mail">{contact.email}</p>
                  <footer>
                    <span>Réponse type</span>
                    <b>{line.reply}</b>
                  </footer>
                  <span className="dv-set__scan" aria-hidden="true" />
                </div>
              </div>
              <div className="dv-set__keys" role="radiogroup" aria-label="Ligne du bureau">
                {devisChannels.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={channel === index}
                    className={channel === index ? "is-on" : ""}
                    onClick={() => setChannel(index)}
                  >
                    <small>{item.code}</small>
                    {item.label}
                  </button>
                ))}
              </div>
              <a className="dv-set__ptt" href={`tel:${linePhone.replace(/\s/g, "")}`}>
                <i aria-hidden="true" />
                Appuyer pour parler
                <b key={linePhone}>{linePhone}</b>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="dv" id="devis" aria-labelledby="devis-title">
        <div className="dv__container">
          <header className="dv__head">
            <div className="dv__kicker">
              <p className="dv__pill">
                <i aria-hidden="true" />
                {devisHero.kicker}
              </p>
              <p className="dv__index">{devisHero.index}</p>
            </div>
            <h2 id="devis-title" className="dv__title">
              {devisHero.title}
              <br />
              <em>{devisHero.accent}</em> {devisHero.rest}
            </h2>
            <p className="dv__intro">{devisHero.intro}</p>
          </header>

          <div className="dv__layout">
            <form className="dv-form" onSubmit={submit} noValidate>
              <ol className="dv-stages">
                {devisSteps.map((item, index) => (
                  <li
                    key={item.code}
                    className={index === step && !sent ? "is-current" : index < step || sent ? "is-done" : ""}
                  >
                    <button type="button" onClick={() => goTo(index)} disabled={sent || index > reached}>
                      {item.code} {item.label}
                    </button>
                  </li>
                ))}
              </ol>

              {sent ? (
                <div className="dv-done">
                  <p className="dv-stage">Demande envoyée</p>
                  <h2>
                    {ticket} reçue.
                  </h2>
                  <p>
                    Merci{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}. Votre messagerie s’ouvre avec la
                    demande prête à envoyer au bureau de Zone B.
                  </p>
                  <ul>
                    <li>Un ingénieur vous rappelle pour préciser le besoin.</li>
                    <li>L’étude se fait avec vous, sur site si c’est utile.</li>
                    <li>Le devis écrit suit, sur le périmètre convenu.</li>
                  </ul>
                  <div className="dv-done__actions">
                    <a className="dv-textlink" href={tel}>
                      Appeler le bureau
                    </a>
                    <a className="dv-textlink" href={`mailto:${contact.email}`}>
                      Écrire
                    </a>
                    <a className="dv-textlink" href={`${whatsapp}?text=${encodeURIComponent(brief)}`}>
                      WhatsApp
                    </a>
                    <button type="button" className="dv-textlink" onClick={copyBrief}>
                      {copied ? "Demande copiée" : "Copier la demande"}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="dv-stage">
                    Étape {String(step + 1).padStart(2, "0")} / 04
                  </p>
                  <h2>{devisStageTitle[step]}</h2>

                  {step === 0 ? (
                    <div className="dv-jobs" role="radiogroup" aria-label="Besoin">
                      {devisJobs.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={job === item.id}
                          className={`dv-job${item.id === "other" ? " is-wide" : ""}${job === item.id ? " is-on" : ""}`}
                          onClick={() => {
                            setJob(item.id);
                            setError("");
                          }}
                        >
                          <JobIcon id={item.id} />
                          <span>
                            <b>{item.title}</b>
                            <small>{item.text}</small>
                          </span>
                          {job === item.id ? <i className="dv-job__tick" aria-hidden="true" /> : null}
                        </button>
                      ))}
                    </div>
                  ) : null}

                  {step === 0 ? (
                    <p className="dv-urgent">
                      {devisHero.urgent}{" "}
                      <a href={tel}>{phone}</a>
                    </p>
                  ) : null}

                  {step === 1 ? (
                    <div className="dv-block">
                      <p className="dv-label">Type de site</p>
                      <div className="dv-chips" role="radiogroup" aria-label="Type de site">
                        {devisSites.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={site === item.id}
                            className={`dv-chip${site === item.id ? " is-on" : ""}`}
                            onClick={() => {
                              setSite(item.id);
                              setError("");
                            }}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                      <div className="dv-split">
                        <div className="dv-field">
                          <p className="dv-label">Nombre de sites</p>
                          <div className="dv-stepper">
                            <button
                              type="button"
                              aria-label="Un site de moins"
                              onClick={() => setSites((value) => Math.max(1, value - 1))}
                            >
                              −
                            </button>
                            <b>{sites}</b>
                            <button
                              type="button"
                              aria-label="Un site de plus"
                              onClick={() => setSites((value) => Math.min(24, value + 1))}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <label className="dv-field">
                          <span className="dv-label">Lieu</span>
                          <input
                            value={place}
                            onChange={(event) => setPlace(event.target.value)}
                            placeholder="Zone B, Dakar"
                            autoComplete="address-level2"
                          />
                        </label>
                      </div>
                    </div>
                  ) : null}

                  {step === 2 ? (
                    <div className="dv-block">
                      <p className="dv-label">Démarrage</p>
                      <div className="dv-chips" role="radiogroup" aria-label="Délai">
                        {devisTimings.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={timing === item.id}
                            className={`dv-chip${timing === item.id ? " is-on" : ""}`}
                            onClick={() => {
                              setTiming(item.id);
                              setError("");
                            }}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                      <p className="dv-label">Échelle</p>
                      <div className="dv-scope" role="radiogroup" aria-label="Échelle du besoin">
                        {devisScopes.map((item, index) => (
                          <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={scope === item.id}
                            className={scopeIndex >= index && scopeIndex > -1 ? "is-on" : ""}
                            onClick={() => {
                              setScope(item.id);
                              setError("");
                            }}
                          >
                            <span>{item.label}</span>
                          </button>
                        ))}
                      </div>
                      <div className="dv-chips">
                        {devisFlags.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={flags.includes(item.id)}
                            className={`dv-chip${flags.includes(item.id) ? " is-on" : ""}`}
                            onClick={() => toggleFlag(item.id)}
                          >
                            + {item.label}
                          </button>
                        ))}
                      </div>
                      <label className="dv-field">
                        <span className="dv-label">À préciser · {notes.length} / 600</span>
                        <textarea
                          value={notes}
                          maxLength={600}
                          rows={4}
                          placeholder="Ce que vous voulez relier, ce qui est déjà en service, les accès…"
                          onChange={(event) => setNotes(event.target.value)}
                        />
                      </label>
                    </div>
                  ) : null}

                  {step === 3 ? (
                    <div className="dv-block">
                      <div className="dv-grid">
                        <label className="dv-field">
                          <span className="dv-label">Nom</span>
                          <input value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />
                        </label>
                        <label className="dv-field">
                          <span className="dv-label">Société, facultatif</span>
                          <input
                            value={company}
                            autoComplete="organization"
                            onChange={(event) => setCompany(event.target.value)}
                          />
                        </label>
                        <label className="dv-field">
                          <span className="dv-label">E-mail</span>
                          <input
                            type="email"
                            value={email}
                            autoComplete="email"
                            onChange={(event) => setEmail(event.target.value)}
                          />
                        </label>
                        <label className="dv-field">
                          <span className="dv-label">Téléphone</span>
                          <input
                            type="tel"
                            value={phoneNumber}
                            autoComplete="tel"
                            onChange={(event) => setPhoneNumber(event.target.value)}
                          />
                        </label>
                      </div>
                      <p className="dv-label">Comment vous joindre</p>
                      <div className="dv-chips" role="radiogroup" aria-label="Moyen de contact">
                        {devisVias.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={via === item.id}
                            className={`dv-chip${via === item.id ? " is-on" : ""}`}
                            onClick={() => setVia(item.id)}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                      <label className="dv-consent">
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(event) => setConsent(event.target.checked)}
                        />
                        <span>
                          ALM Telecoms peut me recontacter au sujet de cette demande. Les coordonnées restent au
                          bureau.
                        </span>
                      </label>
                    </div>
                  ) : null}

                  <div className="dv-nav">
                    <button
                      type="button"
                      className="dv-back"
                      onClick={() => goTo(step - 1)}
                      disabled={step === 0}
                    >
                      Retour
                    </button>
                    <p role={error ? "alert" : undefined}>{error || devisHero.seconds}</p>
                    {step < 3 ? (
                      <button
                        type="button"
                        className="fill-btn fill-btn--accent inline-flex h-12 items-center gap-3 rounded-full pr-1 pl-5 text-sm font-semibold"
                        onClick={advance}
                        onPointerEnter={setFillOrigin}
                        onPointerLeave={setFillOrigin}
                      >
                        {devisNext[step]}
                        <span className="fill-icon grid size-10 place-items-center rounded-full">
                          <Arrow />
                        </span>
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="fill-btn fill-btn--accent inline-flex h-12 items-center gap-3 rounded-full pr-1 pl-5 text-sm font-semibold"
                        onPointerEnter={setFillOrigin}
                        onPointerLeave={setFillOrigin}
                      >
                        {devisNext[3]}
                        <span className="fill-icon grid size-10 place-items-center rounded-full">
                          <Arrow />
                        </span>
                      </button>
                    )}
                  </div>
                </>
              )}
            </form>

            <aside className={`dv-ticket${sent ? " is-sent" : ""}`} aria-live="polite">
              <article className="dv-slip">
                <header>
                  <p>
                    <i aria-hidden="true" />
                    ALM Telecoms
                  </p>
                  <span>Demande</span>
                </header>
                <div className="dv-slip__meta">
                  <strong>{ticket}</strong>
                  <span>{today}</span>
                </div>
                <dl>
                  <div>
                    <dt>Besoin</dt>
                    <i aria-hidden="true" />
                    <dd>{jobLabel}</dd>
                  </div>
                  <div>
                    <dt>Site</dt>
                    <i aria-hidden="true" />
                    <dd>{site ? `${siteLabel} · ${sites}` : "—"}</dd>
                  </div>
                  <div>
                    <dt>Lieu</dt>
                    <i aria-hidden="true" />
                    <dd>{place.trim() || "—"}</dd>
                  </div>
                  <div>
                    <dt>Délai</dt>
                    <i aria-hidden="true" />
                    <dd>{timingLabel}</dd>
                  </div>
                  <div>
                    <dt>Périmètre</dt>
                    <i aria-hidden="true" />
                    <dd>{scopeLabel}</dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <i aria-hidden="true" />
                    <dd>{contactLine}</dd>
                  </div>
                  <div>
                    <dt>Priorité</dt>
                    <i aria-hidden="true" />
                    <dd className="dv-slip__bars">
                      {[0, 1, 2, 3].map((mark) => (
                        <b key={mark} className={mark < priority ? "is-on" : ""} />
                      ))}
                    </dd>
                  </div>
                </dl>
                <p className="dv-slip__band">
                  <span>Étude</span>
                  <b>{sent ? "Au bureau" : "À compléter dans le formulaire"}</b>
                </p>
                <footer>
                  <SlipBarcode />
                  <em>{sent ? "Envoyé" : "Brouillon"}</em>
                  <p>
                    <b>{percent}%</b>
                    <small>{sent ? "Envoyée" : "Complété"}</small>
                  </p>
                </footer>
              </article>
              <p className="dv-ticket__note">Aperçu en direct. C’est ce qui arrive au bureau de Zone B.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="dv-cover" aria-labelledby="cover-title">
        <div className="dv__container dv-cover__grid">
          <div className="dv-cover__copy">
            <div className="dv__kicker">
              <p className="dv__pill dv__pill--light">
                <i aria-hidden="true" />
                {devisCover.kicker}
              </p>
              <p className="dv__index dv__index--light">{devisCover.index}</p>
            </div>
            <h2 id="cover-title" className="dv-cover__title">
              {devisCover.title}
              <br />
              <em>{devisCover.accent}</em>
            </h2>
            <p className="dv-cover__intro">{devisCover.intro}</p>
            <form
              className="dv-lookup"
              onSubmit={checkZone}
              data-form-type="other"
              suppressHydrationWarning
            >
              <span className="dv-lookup__pin" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
                  <circle cx="12" cy="11" r="2.1" />
                </svg>
              </span>
              <label data-form-type="other" suppressHydrationWarning>
                <span className="sr-only">Ville</span>
                <input
                  value={zone}
                  onChange={(event) => setZone(event.target.value)}
                  placeholder={devisCover.placeholder}
                  autoComplete="off"
                  data-form-type="other"
                  data-lpignore="true"
                  data-1p-ignore
                  suppressHydrationWarning
                />
              </label>
              <button type="submit" data-form-type="other" suppressHydrationWarning>
                {devisCover.button}
                <Arrow />
              </button>
            </form>
            {zoneNote ? <p className="dv-lookup__note">{zoneNote}</p> : null}
            <ul className="dv-places">
              {devisPlaces.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={placeId === item.id ? "is-on" : ""}
                    onClick={() => setPlaceId(item.id)}
                    aria-pressed={placeId === item.id}
                  >
                    <b className={item.id === "dakar" ? "is-hq" : ""}>{item.mark}</b>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.line}</small>
                    </span>
                    <em className={item.id === "dakar" ? "is-live" : ""}>
                      {item.id === "dakar" ? <i aria-hidden="true" /> : null}
                      {item.hours}
                    </em>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <CoverMap active={placeId} onPick={setPlaceId} />
        </div>
      </section>

      <section className="dv-sos" id="bureau" aria-labelledby="sos-title">
        <HazardTape text={devisSos.tape} />
        <div className="dv-sos__stage">
          <div className="dv__container dv-sos__grid">
            <span className="dv-beacon" aria-hidden="true">
              <i className="dv-beacon__glow" />
              <i className="dv-beacon__dome" />
              <i className="dv-beacon__base" />
            </span>
            <div>
              <div className="dv__kicker">
                <p className="dv__pill">
                  <i aria-hidden="true" />
                  {devisSos.kicker}
                </p>
                <p className="dv__index">{devisSos.index}</p>
              </div>
              <h2 id="sos-title">
                {devisSos.title}
                <br />
                <em>{devisSos.accent}</em>
              </h2>
              <ul>
                {devisSos.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            </div>
            <div className="dv-sos__panel">
              <p className="dv-sos__clock">
                Heure de Dakar <b>{clock}</b>
              </p>
              <a href={tel}>{phone}</a>
              <div className="dv-sos__facts">
                {devisSos.facts.map((fact) => (
                  <p key={fact.label}>
                    <span>{fact.label}</span>
                    <b>{fact.value}</b>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
        <HazardTape text={devisSos.tapeFoot} reverse />
      </section>

      <DevisFaq />
    </main>
  );
}
