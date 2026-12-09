"use client";

import { useEffect, useRef } from "react";

export function SiteCursor() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!glow || !ring) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let frame = 0;
    let following = false;

    const place = (px: number, py: number) => {
      const xValue = `${px}px`;
      const yValue = `${py}px`;
      glow.style.setProperty("--cx", xValue);
      glow.style.setProperty("--cy", yValue);
      ring.style.setProperty("--cx", xValue);
      ring.style.setProperty("--cy", yValue);
    };

    const tick = () => {
      const ease = reduce ? 1 : 0.14;
      cx += (x - cx) * ease;
      cy += (y - cy) * ease;
      place(cx, cy);
      if (Math.hypot(x - cx, y - cy) > 0.5) {
        frame = window.requestAnimationFrame(tick);
      } else {
        following = false;
        place(x, y);
      }
    };

    const onMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!glow.classList.contains("is-on")) {
        cx = x;
        cy = y;
        glow.classList.add("is-on");
        ring.classList.add("is-on");
        place(x, y);
      }
      if (!following) {
        following = true;
        frame = window.requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      glow.classList.remove("is-on");
      ring.classList.remove("is-on");
    };

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="site-cursor" aria-hidden="true" />
      <span ref={ringRef} className="site-cursor-ring" aria-hidden="true" />
    </>
  );
}
