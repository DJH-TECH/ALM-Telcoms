"use client";

import { useEffect, type RefObject } from "react";

export function useScrollReveal(rootRef: RefObject<HTMLElement | null>, selector: string) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = [...root.querySelectorAll<HTMLElement>(selector)];
    if (nodes.length === 0) return;

    root.classList.add("is-reveal-ready");

    const show = (node: HTMLElement, delay = 0) => {
      if (delay > 0) node.style.setProperty("--reveal-d", `${delay}ms`);
      node.classList.add("is-in");
    };

    const waiting = nodes.filter((node) => {
      const rect = node.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * 0.92;
      if (visible) show(node);
      return !visible;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        let step = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          show(target, Math.min(step, 5) * 65);
          step += 1;
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 },
    );

    waiting.forEach((node) => observer.observe(node));

    return () => {
      observer.disconnect();
      root.classList.remove("is-reveal-ready");
    };
  }, [rootRef, selector]);
}
