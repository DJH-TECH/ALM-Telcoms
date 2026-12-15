"use client";

import { teamIntroByLocale, teamPassesByLocale } from "@/content/team";
import { useLocale, useLocalized } from "@/lib/locale";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

function setFillOrigin(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--bx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--by", `${event.clientY - rect.top}px`);
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 12 L12 4 M6 4h6v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlipIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M12.6 6.2A5 5 0 1 0 13 9.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12.2 3.4 13.6 6.3 10.6 6.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="currentColor" />
      <path d="M4.6 8.2 6.8 10.3 11.4 5.7" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TeamSection() {
  const { t } = useLocale();
  const teamIntro = useLocalized(teamIntroByLocale);
  const teamPasses = useLocalized(teamPassesByLocale);
  const [openId, setOpenId] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const kickRef = useRef<(index: number, force: number) => void>(() => {});

  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const passes = [...list.querySelectorAll<HTMLElement>(".crew-pass")];
    const hangs = passes.map(() => ({ a: 0, v: 0 }));
    let running = false;
    let frame = 0;
    const stiff = 0.035;
    const damp = 0.94;
    const max = 22;

    const tick = () => {
      let moving = false;
      hangs.forEach((hang, index) => {
        hang.v += -stiff * hang.a;
        hang.v *= damp;
        hang.a = Math.min(max, Math.max(-max, hang.a + hang.v));
        if (Math.abs(hang.a) > 0.02 || Math.abs(hang.v) > 0.02) moving = true;
        else {
          hang.a = 0;
          hang.v = 0;
        }
        passes[index].style.setProperty("--a", `${hang.a.toFixed(3)}deg`);
        passes[index].style.setProperty("--sh", (hang.a * 3).toFixed(2));
      });
      if (moving) frame = window.requestAnimationFrame(tick);
      else running = false;
    };

    const kick = (index: number, force: number) => {
      const hang = hangs[index];
      if (!hang) return;
      hang.v += force * 0.12;
      if (!running) {
        running = true;
        frame = window.requestAnimationFrame(tick);
      }
    };
    kickRef.current = kick;

    let lastX: number | null = null;
    let lastT = 0;
    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      if (lastX !== null && now - lastT < 80) {
        const speed = (event.clientX - lastX) / Math.max(1, now - lastT);
        hangs.forEach((_, index) => {
          const rect = passes[index].getBoundingClientRect();
          const center = rect.left + rect.width / 2;
          const distance = Math.abs(event.clientX - center);
          const reach = rect.width * 0.75;
          if (distance < reach && event.clientY > rect.top && event.clientY < rect.bottom) {
            const lever = Math.min(1, Math.max(0.2, (event.clientY - rect.top) / rect.height));
            kick(index, speed * 9 * lever * (1 - distance / reach));
          }
        });
      }
      lastX = event.clientX;
      lastT = now;
    };

    const onEnter = (event: Event) => {
      const pass = (event.target as HTMLElement).closest(".crew-pass");
      const index = passes.indexOf(pass as HTMLElement);
      if (index >= 0) kick(index, index % 2 ? 12 : -12);
    };

    const onLeave = () => {
      lastX = null;
    };

    list.addEventListener("pointermove", onMove);
    list.addEventListener("pointerleave", onLeave);
    passes.forEach((pass) => pass.addEventListener("pointerenter", onEnter));

    return () => {
      window.cancelAnimationFrame(frame);
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerleave", onLeave);
      passes.forEach((pass) => pass.removeEventListener("pointerenter", onEnter));
    };
  }, []);

  return (
    <section id="equipe" className="crew" aria-labelledby="equipe-title">
      <div className="crew-wrap">
        <header className="crew-head">
          <div>
            <div className="crew-kicker">
              <span>
                <i aria-hidden="true" />
                {teamIntro.kicker}
              </span>
              <b>{teamIntro.index}</b>
            </div>
            <h2 id="equipe-title">
              {teamIntro.title} <em>{teamIntro.accent}</em>
            </h2>
          </div>
          <div className="crew-aside">
            <p>{teamIntro.note}</p>
            <p className="crew-hint">
              <i aria-hidden="true" />
              {teamIntro.hint}
            </p>
          </div>
        </header>

        <div className="crew-stage">
          <div className="crew-stage-in">
            <div className="crew-rail" aria-hidden="true">
              <span>{teamIntro.rail}</span>
            </div>
            <ul className="crew-list" ref={listRef}>
              {teamPasses.map((pass) => {
                const open = openId === pass.id;
                const fullName = `${pass.first} ${pass.last}`;
                return (
                  <li key={pass.id}>
                    <button
                      type="button"
                      className={open ? "crew-pass is-on" : "crew-pass"}
                      data-edge={pass.edge || undefined}
                      style={{ ["--drop" as string]: `${pass.drop}px` }}
                      aria-pressed={open}
                      aria-label={
                        open
                          ? t(`Retourner le laissez-passer de ${fullName}`, `Flip ${fullName}'s pass`)
                          : t(
                              `Ouvrir le laissez-passer de ${fullName}, ${pass.role}`,
                              `Open ${fullName}'s pass, ${pass.role}`,
                            )
                      }
                      onClick={(event) => {
                        const passes = listRef.current?.querySelectorAll(".crew-pass");
                        const index = passes ? [...passes].indexOf(event.currentTarget) : -1;
                        if (index >= 0) kickRef.current(index, open ? -8 : 8);
                        setOpenId((current) => (current === pass.id ? null : pass.id));
                      }}
                    >
                      <span className="crew-peg" aria-hidden="true" />
                      <span className="crew-hook" aria-hidden="true" />
                      <span className="crew-lanyard" aria-hidden="true">
                        <b>ALM ALM</b>
                      </span>
                      <span className="crew-buckle" aria-hidden="true" />
                      <span className="crew-card">
                        <span className="crew-face" aria-hidden={open}>
                          <span className="crew-meta">
                            <span>Passe du site</span>
                            <span>{pass.code}</span>
                          </span>
                          <span className="crew-photo">
                            <Image src={pass.image} alt={open ? "" : `Portrait de ${fullName}`} fill quality={75} sizes="240px" />
                          </span>
                          <strong>{fullName}</strong>
                          <em>{pass.role}</em>
                          <span className="crew-marks">
                            {pass.marks.map((mark) => (
                              <i key={mark}>{mark}</i>
                            ))}
                          </span>
                          <span className="crew-foot">
                            <span className="crew-bars" aria-hidden="true" />
                            <span className="crew-turn">
                              <FlipIcon />
                            </span>
                          </span>
                        </span>
                        <span className="crew-face crew-back" aria-hidden={!open}>
                          <span className="crew-meta">
                            <span>Identifiants</span>
                            <span>{pass.code}</span>
                          </span>
                          <ul className="crew-ids">
                            {pass.ids.map((item) => (
                              <li key={item}>
                                <Check />
                                {item}
                              </li>
                            ))}
                          </ul>
                          <span className="crew-stats">
                            <span>
                              {t("Années", "Years")}
                              <b>{pass.years}</b>
                            </span>
                            <span>
                              {t("Projets", "Projects")}
                              <b>{pass.projects}</b>
                            </span>
                          </span>
                          <blockquote>« {pass.quote} »</blockquote>
                          <span className="crew-foot">
                            <span className="crew-turn is-back">
                              <FlipIcon />
                            </span>
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="crew-join">
          <p>
            <span className="crew-join-mark" aria-hidden="true">
              05
            </span>
            <span>
              <b>{teamIntro.joinTitle}</b>
              <span>{teamIntro.joinText}</span>
            </span>
          </p>
          <a
            href="/demander-un-devis"
            className="fill-btn fill-btn--dark"
            onPointerEnter={setFillOrigin}
            onPointerLeave={setFillOrigin}
          >
            {teamIntro.joinCta}
            <span className="fill-icon">
              <Arrow />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
