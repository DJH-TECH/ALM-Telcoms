"use client";

import { useLayoutEffect, useRef } from "react";

export function useScrollRise<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const nodes = [...root.querySelectorAll<HTMLElement>("[data-rise]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-shown"));
      root.classList.add("is-armed");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );

    const cleanups: Array<() => void> = [];
    const view = window.innerHeight;

    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      const seen = node.classList.contains("is-in") || node.classList.contains("is-shown");
      if (seen || (rect.top <= view * 0.42 && rect.bottom > 0)) node.classList.add("is-shown");
      else if (rect.top < view && rect.bottom > 0) node.classList.add("is-in");
      else observer.observe(node);

      const onFocus = () => {
        if (node.classList.contains("is-shown") || node.classList.contains("is-in")) return;
        node.classList.add("is-in");
        observer.unobserve(node);
      };
      node.addEventListener("focusin", onFocus);
      cleanups.push(() => node.removeEventListener("focusin", onFocus));
    }

    root.classList.add("is-armed");
    return () => {
      observer.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return ref;
}
