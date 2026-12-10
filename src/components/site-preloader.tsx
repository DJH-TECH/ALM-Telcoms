"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const STAGES = [
  "Conseil et expertise",
  "Formation et audit",
  "SAV et maintenance",
] as const;

export function SitePreloader() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const statusRef = useRef<HTMLElement>(null);
  const coordRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) return;
    document.documentElement.classList.add("alm-pre-skip");
    const frame = requestAnimationFrame(() => setVisible(false));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const numEl = numRef.current;
    const barEl = barRef.current;
    const statusEl = statusRef.current;
    const coordEl = coordRef.current;
    if (!root || !numEl || !barEl || !statusEl || !coordEl) return;

    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = 1200;

    if (reduced) return;

    html.classList.add("alm-pre-lock");

    let frame = 0;
    let start = 0;
    let shown = 0;
    let stage = 0;
    let lastRounded = 0;
    let swapTimer = 0;
    let openTimer = 0;
    let hideTimer = 0;
    let finished = false;

    const rescue = window.setTimeout(() => {
      if (!finished) {
        paint(100);
        finish();
      }
    }, 5000);

    function paint(value: number) {
      const rounded = Math.round(value);
      if (rounded !== lastRounded) {
        lastRounded = rounded;
        numEl!.textContent = String(rounded).padStart(3, "0");
      }
      barEl!.style.width = `${value}%`;
      const nextStage = Math.min(
        STAGES.length - 1,
        value >= 100 ? STAGES.length - 1 : Math.floor(value / (100 / STAGES.length)),
      );
      if (nextStage !== stage) {
        stage = nextStage;
        statusEl!.classList.add("is-swap");
        window.clearTimeout(swapTimer);
        swapTimer = window.setTimeout(() => {
          statusEl!.textContent = STAGES[stage];
          statusEl!.classList.remove("is-swap");
        }, 140);
      }
    }

    function finish() {
      if (finished) return;
      finished = true;
      window.cancelAnimationFrame(frame);
      root!.classList.add("is-leaving");
      html.classList.remove("alm-pre-lock");
      openTimer = window.setTimeout(() => {
        root!.classList.add("is-open");
      }, 40);
      hideTimer = window.setTimeout(() => setVisible(false), 480);
    }

    function tick(now: number) {
      if (finished) return;
      if (!start) start = now;
      const progress = Math.min(1, (now - start) / duration);
      shown = progress >= 1 ? 100 : progress * 100;
      paint(shown);
      if (shown === 100) {
        finish();
        return;
      }
      frame = window.requestAnimationFrame(tick);
    }

    const place = (clientX: number, clientY: number) => {
      const rect = root.getBoundingClientRect();
      const x = Math.max(0, Math.round(clientX - rect.left));
      const y = Math.max(0, Math.round(clientY - rect.top));
      coordEl.textContent = `X ${x}  ·  Y ${y}`;
    };
    place(window.innerWidth / 2, window.innerHeight / 2);
    const onPointer = (event: PointerEvent) => place(event.clientX, event.clientY);
    root.addEventListener("pointermove", onPointer);

    frame = window.requestAnimationFrame(tick);

    return () => {
      finished = true;
      window.cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onPointer);
      window.clearTimeout(swapTimer);
      window.clearTimeout(openTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(rescue);
      html.classList.remove("alm-pre-lock");
    };
  }, []);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="alm-pre" role="status" aria-live="polite" aria-busy="true" aria-label="Chargement du site">
      <div className="alm-pre-frame">
        <span className="alm-pre-corner is-tl" aria-hidden="true" />
        <span className="alm-pre-corner is-tr" aria-hidden="true" />
        <span className="alm-pre-corner is-bl" aria-hidden="true" />
        <span className="alm-pre-corner is-br" aria-hidden="true" />
        <span className="alm-pre-tick is-top" aria-hidden="true" />
        <span className="alm-pre-tick is-right" aria-hidden="true" />
        <span className="alm-pre-tick is-bottom" aria-hidden="true" />
        <span className="alm-pre-tick is-left" aria-hidden="true" />
        <span className="alm-pre-brand">
          <Image src="/logo-mark.png" alt="" width={148} height={42} unoptimized />
        </span>
        <span className="alm-pre-meta">
          <i />
          <span ref={statusRef}>{STAGES[0]}</span>
        </span>
        <span className="alm-pre-place" ref={coordRef}>
          X 0 · Y 0
        </span>
        <span className="alm-pre-kind">Conçu à Dakar, entretenu pour durer</span>
      </div>

      <div className="alm-pre-inner">
        <p className="alm-pre-num">
          <b ref={numRef}>000</b>
          <small>%</small>
        </p>
        <span className="alm-pre-bar" aria-hidden="true">
          <i ref={barRef} />
        </span>
      </div>
    </div>
  );
}
