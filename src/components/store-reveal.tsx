"use client";

import { useEffect } from "react";

export function StoreReveal() {
  useEffect(() => {
    const section = document.getElementById("fiber-store");
    if (!section) return;
    const cards = [...section.querySelectorAll<HTMLElement>(".store-card")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    section.classList.add("is-ready");
    const show = (card: HTMLElement) => card.classList.add("is-in");
    const waiting = cards.filter((card) => {
      const rect = card.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
      if (visible) show(card);
      return !visible;
    });
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target as HTMLElement);
          seen.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 },
    );
    waiting.forEach((card) => seen.observe(card));
    return () => seen.disconnect();
  }, []);

  return null;
}
