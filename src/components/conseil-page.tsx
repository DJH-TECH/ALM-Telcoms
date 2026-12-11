"use client";

import { conseilPage } from "@/content/conseil";
import type { PoleContent } from "@/content/pole";
import { contact } from "@/content/nav";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

const POLE_REVEAL =
  ".sd-scope__head, .sd-job, .sd-wait__head, .sd-fibre, .sd-wait__panel, .sd-sla__head, .sd-step, .sd-proof, .sd-faq__label, .sd-q, .sd-more__head, .sd-card";

function studyHref(subject: string) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

function setFillOrigin(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--bx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--by", `${event.clientY - rect.top}px`);
}

function probePoint(progress: number) {
  const rows = 4;
  const span = Math.min(0.999, Math.max(0, progress)) * rows;
  const row = Math.floor(span);
  const local = span - row;
  return {
    x: (row % 2 === 0 ? local : 1 - local) * 100,
    y: ((row + 0.5) / rows) * 100,
  };
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ConseilPage() {
  return <PolePage content={conseilPage} />;
}

export function PolePage({ content }: { content: PoleContent }) {
  const {
    hero: conseilHero,
    survey: surveyCopy,
    findings,
    jobs,
    jobsIntro,
    moreLinks,
    proof,
    steps,
    stepsIntro,
    wait: waitIntro,
    waitLines,
    waitMarks,
    faqs,
  } = content;
  const [progress, setProgress] = useState(0);
  const [flying, setFlying] = useState(false);
  const [done, setDone] = useState(false);
  const [run, setRun] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [flash, setFlash] = useState<number | null>(null);
  const [openJob, setOpenJob] = useState(0);
  const [step, setStep] = useState(0);
  const [lit, setLit] = useState(-1);
  const [slaOn, setSlaOn] = useState(false);
  const locked = useRef(false);
  const announced = useRef(0);
  const pageRef = useRef<HTMLDivElement>(null);
  const slaRef = useRef<HTMLOListElement>(null);
  useScrollReveal(pageRef, POLE_REVEAL);
  const phone = contact.phones[0];
  const probe = probePoint(progress);
  const current = findings.find((item) => item.id === active) ?? null;
  const activeLine = [...waitLines].reverse().find((line) => line.from <= step);
  const loss = [0.18, 0.4, 0.62, 0.84, 1][step] ?? 0.18;
  const cut = [0, 0.2, 0.5, 0.78, 1][step] ?? 0;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let stopped = false;
    if (reduce) {
      frame = requestAnimationFrame(() => {
        if (stopped) return;
        setProgress(1);
        setDone(true);
        setFlying(false);
      });
      return () => {
        stopped = true;
        cancelAnimationFrame(frame);
      };
    }

    const start = performance.now();
    const tick = (now: number) => {
      if (stopped) return;
      const next = Math.min(1, (now - start) / 7400);
      setProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
      else {
        setFlying(false);
        setDone(true);
      }
    };
    frame = requestAnimationFrame(() => {
      if (stopped) return;
      setFlying(true);
      setDone(false);
      frame = requestAnimationFrame(tick);
    });
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
    };
  }, [run]);

  useEffect(() => {
    const last = [...findings].reverse().find((item) => progress >= item.at);
    if (!last || last.id <= announced.current) return;
    announced.current = last.id;
    setFlash(last.id);
    if (!locked.current) setActive(last.id);
  }, [findings, progress]);

  useEffect(() => {
    if (flash == null) return;
    const timer = window.setTimeout(() => setFlash(null), 900);
    return () => window.clearTimeout(timer);
  }, [flash]);

  useEffect(() => {
    const node = slaRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setSlaOn(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setSlaOn(true);
      },
      { threshold: 0.28 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function replay() {
    if (flying) return;
    locked.current = false;
    announced.current = 0;
    setActive(null);
    setProgress(0);
    setDone(false);
    setRun((value) => value + 1);
  }

  function pick(id: number) {
    locked.current = true;
    setActive(id);
  }

  function changeStep(value: number) {
    setLit(value > step ? value : -1);
    setStep(value);
  }

  const foundCount = findings.filter((item) => progress >= item.at).length;

  return (
    <div ref={pageRef} className="sd-page">
      <section className="sd is-js" aria-labelledby={`${content.id}-title`}>
        <div className="sd__container">
          <div className="sd__head">
            <div className="sd__lead">
              <nav className="sd__crumb" aria-label="Fil d’Ariane">
                {conseilHero.crumb.map((item) => (
                  <span key={item.href}>
                    <a href={item.href}>{item.label}</a>
                    <span aria-hidden="true"> / </span>
                  </span>
                ))}
                <span aria-current="page">{conseilHero.current}</span>
              </nav>
              <div className="sd__kicker">
                <p className="sd__pill">
                  <i aria-hidden="true" />
                  {conseilHero.kicker}
                </p>
                <p className="sd__index">{conseilHero.index}</p>
              </div>
              <h1 id={`${content.id}-title`} className="sd__title">
                {conseilHero.title} <em>{conseilHero.accent}</em>
              </h1>
            </div>
            <div className="sd__aside">
              <div className="sd__intro">
                <p>{conseilHero.intro}</p>
              </div>
              <dl className="sd__facts">
                {conseilHero.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="sd__ctas">
                <a
                  href={studyHref(content.mailSubject)}
                  className="fill-btn fill-btn--accent inline-flex h-14 items-center gap-3 rounded-full pr-1.5 pl-6 text-sm font-semibold"
                  onPointerEnter={setFillOrigin}
                  onPointerLeave={setFillOrigin}
                >
                  {conseilHero.cta}
                  <span className="fill-icon grid size-11 place-items-center rounded-full">
                    <Arrow />
                  </span>
                </a>
                <a className="sd__call" href={`tel:${phone.replace(/\s/g, "")}`}>
                  <span>{conseilHero.call}</span>
                  <b>{phone}</b>
                </a>
              </div>
            </div>
          </div>

          <div className="sd__layout">
            <figure className={`sd-scan${flying ? " is-flying" : ""}${done ? " is-done" : ""}`}>
              <div className="sd-scan__hud">
                <span className="sd-scan__live">
                  <i aria-hidden="true" />
                  {done ? surveyCopy.done : surveyCopy.live}
                </span>
                <span>{surveyCopy.meta}</span>
              </div>
              <div className="sd-scan__canvas">
                <Plan label={content.planLabel} />
                <div className="sd-scan__fog" aria-hidden="true">
                  {[0, 1, 2, 3].map((row) => (
                    <span
                      key={row}
                      style={{ "--c": String(Math.min(1, Math.max(0, progress * 4 - row))) } as CSSProperties}
                    />
                  ))}
                </div>
                {findings.map((item) => {
                  const found = progress >= item.at;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`sd-pin${item.sev === "soon" ? " is-soon" : ""}${item.sev === "watch" ? " is-watch" : ""}${found ? " is-found" : ""}${active === item.id ? " is-active" : ""}`}
                      style={{ "--x": item.x, "--y": item.y } as CSSProperties}
                      aria-label={`${item.id}. ${item.title}, ${item.label}`}
                      aria-pressed={active === item.id}
                      tabIndex={found ? 0 : -1}
                      onClick={() => pick(item.id)}
                    >
                      <b>{item.id}</b>
                    </button>
                  );
                })}
                <div
                  className="sd-probe"
                  style={{ "--qx": `${probe.x}%`, "--qy": `${probe.y}%` } as CSSProperties}
                  aria-hidden="true"
                >
                  <span className="sd-probe__foot" />
                  <svg viewBox="0 0 52 52">
                    <circle className="is-rotor" cx="10" cy="10" r="7" />
                    <circle className="is-rotor" cx="42" cy="10" r="7" />
                    <circle className="is-rotor" cx="10" cy="42" r="7" />
                    <circle className="is-rotor" cx="42" cy="42" r="7" />
                    <path d="M16 16 L36 36 M36 16 L16 36" />
                    <rect className="is-body" x="19" y="19" width="14" height="14" rx="3" />
                  </svg>
                </div>
              </div>
              <div className="sd-scan__bar">
                <span>
                  Couvert <b>{Math.round(progress * 100)}%</b>
                </span>
                <span>
                  Constats <b>{foundCount}/5</b>
                </span>
                <button type="button" className="sd-scan__replay" onClick={replay} disabled={flying}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v6h-6" />
                  </svg>
                  {surveyCopy.replay}
                </button>
              </div>
              <p className="sd-scan__note">{surveyCopy.note}</p>
            </figure>

            <aside className="sd-rep" aria-live="polite">
              <div className="sd-rep__head">
                <span>{surveyCopy.report}</span>
                <span>{foundCount}/5</span>
              </div>
              <p className="sd-rep__addr">{surveyCopy.address}</p>
              <ul className="sd-rep__list">
                {findings.map((item) => {
                  const found = progress >= item.at;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`sd-find${found ? " is-found" : ""}${flash === item.id ? " is-new" : ""}`}
                        data-sev={item.sev}
                        aria-pressed={active === item.id}
                        onClick={() => pick(item.id)}
                      >
                        <span className="sd-find__no">{item.id}</span>
                        <span>{item.title}</span>
                        <span className="sd-find__sev">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div key={current?.id ?? "empty"} className="sd-rep__detail is-enter">
                {current ? (
                  <>
                    <p className="sd-rep__where">{current.where}</p>
                    <p className="sd-rep__fix">{current.fix}</p>
                    <p className="sd-rep__cost">
                      <span>{surveyCopy.cost}</span>
                      <b>{current.phase}</b>
                    </p>
                  </>
                ) : (
                  <p className="sd-rep__fix">{surveyCopy.empty}</p>
                )}
              </div>
              <div className="sd-rep__foot">
                {surveyCopy.foot.map((item) => (
                  <span key={item.label}>
                    {item.label}
                    <b>{item.value}</b>
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="sd-scope" aria-labelledby="missions-title">
        <div className="sd-scope__container">
          <div className="sd-scope__head">
            <div>
              <div className="sd-scope__kicker">
                <p className="sd-scope__index">{jobsIntro.index}</p>
              </div>
              <h2 id="missions-title" className="sd-scope__title">
                {jobsIntro.title} <em>{jobsIntro.accent}</em>
              </h2>
            </div>
            <p className="sd-scope__intro">{jobsIntro.intro}</p>
          </div>
          <div className="sd-scope__table">
            <div className="sd-scope__cols" aria-hidden="true">
              <span>N°</span>
              <span>Mission</span>
              <span>Durée</span>
              <span>Prix</span>
              <span />
            </div>
            {jobs.map((job, index) => {
              const open = openJob === index;
              return (
                <article key={job.code} className={`sd-job${open ? " is-open" : ""}`}>
                  <h3 className="sd-job__h">
                    <button
                      type="button"
                      className="sd-job__btn"
                      aria-expanded={open}
                      onClick={() => setOpenJob(open ? -1 : index)}
                    >
                      <span className="sd-job__no">{job.code}</span>
                      <span className="sd-job__name">{job.name}</span>
                      <span className="sd-job__time">{job.time}</span>
                      <span className="sd-job__from">{job.quote}</span>
                      <span className="sd-job__plus" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="sd-job__panel" inert={!open}>
                    <div className="sd-job__inner">
                      <p>{job.text}</p>
                      <ul className="sd-job__chips">
                        {job.chips.map((chip) => (
                          <li key={chip}>{chip}</li>
                        ))}
                      </ul>
                      <a className="sd-job__link" href={studyHref(`Mission : ${job.name}`)}>
                        Demander cette mission
                        <Arrow />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`sd-wait${step > 0 ? " is-costly" : ""}`} aria-labelledby="attente-title">
        <div className="sd-wait__container">
          <div className="sd-wait__head">
            <div>
              <div className="sd-wait__kicker">
                <p className="sd-wait__index">{waitIntro.index}</p>
              </div>
              <h2 id="attente-title" className="sd-wait__title">
                {waitIntro.title} <em>{waitIntro.accent}</em>
              </h2>
            </div>
            <p className="sd-wait__intro">{waitIntro.intro}</p>
          </div>
          <div className="sd-wait__layout">
            <figure
              className="sd-fibre"
              style={{ "--loss": String(loss), "--cut": String(cut) } as CSSProperties}
            >
              <FibreLink label={content.fibreLabel} />
              <span key={step} className="sd-fibre__stage is-swap">
                {waitMarks[step]}
              </span>
            </figure>
            <div className="sd-wait__panel">
              <div className="sd-wait__label">
                <span>{waitIntro.label}</span>
                <output>{waitMarks[step]}</output>
              </div>
              <input
                className="sd-wait__range"
                type="range"
                min={0}
                max={4}
                step={1}
                value={step}
                aria-valuetext={waitMarks[step]}
                aria-label={waitIntro.label}
                style={{ "--fill": `${(step / 4) * 100}%` } as CSSProperties}
                onChange={(event) => changeStep(Number(event.target.value))}
              />
              <div className="sd-wait__scale" aria-hidden="true">
                <span>Aujourd’hui</span>
                <span>6 mois</span>
                <span>12 mois</span>
              </div>
              <ul className="sd-bill">
                {waitLines.map((line) => (
                  <li key={line.label} className={line.from <= step ? `is-on${line.from === lit ? " is-new" : ""}` : undefined}>
                    <span>{line.label}</span>
                    <b>{line.note}</b>
                  </li>
                ))}
              </ul>
              <div className="sd-wait__total">
                <span>
                  {waitIntro.total}
                  <br />
                  <b>{waitMarks[step]}</b>
                </span>
                <strong>{step === 0 ? waitIntro.calm : waitIntro.risk}</strong>
              </div>
              <p className="sd-wait__x">
                {step === 0 ? waitIntro.start : activeLine?.label}
              </p>
              <p className="sd-wait__x">{waitIntro.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sd-sla" aria-labelledby="deroule-title">
        <div className="sd-sla__container">
          <div className="sd-sla__head">
            <div>
              <p className="sd-sla__index">{stepsIntro.index}</p>
              <h2 id="deroule-title" className="sd-sla__title">
                {stepsIntro.title} <em>{stepsIntro.accent}</em>
              </h2>
            </div>
            <p className="sd-sla__intro">{stepsIntro.intro}</p>
          </div>
          <ol
            ref={slaRef}
            className="sd-sla__steps"
            style={{ "--p": slaOn ? "1" : "0" } as CSSProperties}
          >
            {steps.map((item, index) => (
              <li key={item.time} className={`sd-step${slaOn ? " is-on" : ""}${index === steps.length - 1 ? " is-end" : ""}`}>
                <span className="sd-step__t">{item.time}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sd-faq" aria-labelledby="questions-title">
        <div className="sd-faq__container">
          <div className="sd-faq__layout">
            <article className="sd-proof">
              <figure className="sd-proof__media">
                <Image
                  src={proof.image}
                  alt={proof.alt}
                  fill
                  quality={75}
                  sizes="(min-width: 1024px) 560px, 100vw"
                />
                <span className="sd-proof__tag">{proof.tag}</span>
              </figure>
              <div className="sd-proof__body">
                <h2>{proof.title}</h2>
                <p>{proof.text}</p>
                <dl className="sd-proof__stats">
                  {proof.stats.map((item) => (
                    <div key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <blockquote className="sd-proof__quote">
                  <p>{proof.quote}</p>
                  <footer>{proof.by}</footer>
                </blockquote>
              </div>
            </article>
            <div>
              <h2 id="questions-title" className="sd-faq__label">
                Questions fréquentes
              </h2>
              <div className="sd-faq__list">
                {faqs.map((item) => (
                  <details key={item.q} className="sd-q">
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sd-more" aria-labelledby="autres-title">
        <div className="sd-more__container">
          <div className="sd-more__head">
            <h2 id="autres-title" className="sd-more__title">
              Les autres pôles
            </h2>
          </div>
          <ul className="sd-more__list">
            {moreLinks.map((item) => (
              <li key={item.href}>
                <a className="sd-card" href={item.href}>
                  <span className="sd-card__no">{item.code}</span>
                  <b>{item.title}</b>
                  <small>{item.note}</small>
                  <span className="sd-card__go" aria-hidden="true">
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function Plan({ label }: { label: string }) {
  return (
    <svg className="sd-scan__svg" viewBox="0 0 720 460" role="img" aria-label={label}>
      <rect className="sd-scan__plot" x="24" y="20" width="672" height="420" rx="10" />
      <path className="sd-scan__soft" d="M24 248 H696" />
      <path className="sd-scan__soft" d="M250 20 V440" />
      <rect className="sd-scan__stack" x="58" y="58" width="168" height="132" rx="2" />
      <path className="sd-scan__tex" d="M58 102 H226 M58 146 H226 M112 58 V190 M168 58 V190" />
      <rect className="sd-scan__stack" x="468" y="64" width="176" height="146" rx="2" />
      <path className="sd-scan__tex" d="M468 112 H644 M468 160 H644 M526 64 V210 M586 64 V210" />
      <path className="sd-scan__line is-bold" d="M142 190 V214 H196 V300 H470 V214 H556 V210" />
      <circle className="sd-scan__pipe" cx="196" cy="300" r="16" />
      <circle className="sd-scan__pipe" cx="360" cy="300" r="16" />
      <circle className="sd-scan__pipe" cx="470" cy="300" r="16" />
      <rect className="sd-scan__glass" x="332" y="168" width="56" height="36" rx="4" />
      <path className="sd-scan__gutter" d="M142 214 H196" />
      <text className="sd-scan__lbl" x="70" y="48">
        BÂT. A
      </text>
      <text className="sd-scan__lbl" x="480" y="52">
        BÂT. B
      </text>
      <text className="sd-scan__lbl" x="168" y="332">
        C12
      </text>
      <text className="sd-scan__lbl" x="338" y="332">
        B2
      </text>
      <text className="sd-scan__lbl" x="40" y="428">
        N
      </text>
      <text className="sd-scan__lbl" x="600" y="428">
        20 m
      </text>
    </svg>
  );
}

function FibreLink({ label }: { label: string }) {
  return (
    <svg className="sd-fibre__svg" viewBox="0 0 640 400" role="img" aria-label={label}>
      <path className="sd-fibre__soft" d="M36 318 H604" />
      <rect className="sd-fibre__site" x="48" y="78" width="96" height="168" rx="2" />
      <path className="sd-fibre__win" d="M64 98 H128 M64 126 H128 M64 154 H128 M86 78 V246" />
      <rect className="sd-fibre__site" x="496" y="78" width="96" height="168" rx="2" />
      <path className="sd-fibre__win" d="M512 98 H576 M512 126 H576 M512 154 H576 M534 78 V246" />
      <path className="sd-fibre__duct" d="M144 286 H496" />
      <path className="sd-fibre__core" d="M96 150 H144 V286 H496 V150 H544" />
      <path className="sd-fibre__loss" d="M250 286 H400" />
      <g className="sd-fibre__break">
        <path d="M312 268 L336 304 M336 268 L312 304" />
        <path d="M300 250 H348" />
      </g>
      <g className="sd-fibre__alert">
        <rect x="470" y="214" width="92" height="28" rx="14" fill="#0f1115" />
        <text className="sd-fibre__badge" x="516" y="233" textAnchor="middle">
          BASCULE
        </text>
      </g>
      <text className="sd-fibre__tag" x="62" y="66">
        SITE A
      </text>
      <text className="sd-fibre__tag" x="508" y="66">
        SITE B
      </text>
      <text className="sd-fibre__tag" x="286" y="348">
        FOURREAU
      </text>
    </svg>
  );
}
