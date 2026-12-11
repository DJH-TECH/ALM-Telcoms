"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const READ_STORAGE_KEY = "alm_blog_read_slugs";

export interface TocItem {
  id: string;
  label: string;
}

interface ArticleSidebarProps {
  items: TocItem[];
  bodyId: string;
  title: string;
  readMinutes: number;
  backHref: string;
  backLabel: string;
}

function openShare(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

/** Colonne latérale de la note : progression, sommaire, partage, retour. */
export function ArticleSidebar({
  items,
  bodyId,
  title,
  readMinutes,
  backHref,
  backLabel,
}: ArticleSidebarProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  // Section en cours (sommaire).
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  // Progression de lecture, calculée sur le corps de l'article.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const body = document.getElementById(bodyId);
      if (!body) return;
      const start = body.getBoundingClientRect().top + window.scrollY;
      const end = start + body.offsetHeight - window.innerHeight * 0.5;
      const raw = (window.scrollY - start) / Math.max(1, end - start);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [bodyId]);

  const percent = Math.round(progress * 100);
  const minutesLeft = Math.max(0, Math.ceil(readMinutes * (1 - progress)));

  const shareLinkedIn = () =>
    openShare(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
    );
  const shareX = () =>
    openShare(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(title)}`,
    );
  const shareFacebook = () =>
    openShare(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
    );
  const sendByMail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(window.location.href)}`;
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="bl-side">
      <section className="bl-side__card" aria-label="Progression de lecture">
        <p className="bl-side__kicker">Lu jusqu’ici</p>
        <div className="bl-side__row">
          <span className="bl-side__pct">
            {percent}
            <small> %</small>
          </span>
          <span className="bl-side__left">
            {minutesLeft > 0 ? `${minutesLeft} min restantes` : "Lecture terminée"}
          </span>
        </div>
        <div
          className="bl-side__bar"
          role="progressbar"
          aria-label="Progression de lecture"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
      </section>

      <nav className="bl-side__card" aria-label="Sommaire de la note">
        <p className="bl-side__kicker">Sur cette note</p>
        <ol className="bl-side__toc">
          {items.map((item, index) => {
            const isOn = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`bl-side__toc-link${isOn ? " is-on" : ""}`}
                  aria-current={isOn ? "location" : undefined}
                >
                  <span className="bl-side__num">{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <section className="bl-side__card" aria-label="Partager cette note">
        <p className="bl-side__kicker">Partager cette note</p>
        <div className="bl-side__share">
          <button type="button" className="bl-side__icon" aria-label="Partager sur LinkedIn" onClick={shareLinkedIn}>
            in
          </button>
          <button type="button" className="bl-side__icon" aria-label="Partager sur X" onClick={shareX}>
            X
          </button>
          <button type="button" className="bl-side__icon" aria-label="Partager sur Facebook" onClick={shareFacebook}>
            f
          </button>
          <button type="button" className="bl-side__icon" aria-label="Envoyer par e-mail" onClick={sendByMail}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3.5 6.5 8.5 6 8.5-6" />
            </svg>
          </button>
          <button
            type="button"
            className={`bl-side__icon${copied ? " is-done" : ""}`}
            aria-label={copied ? "Lien copié" : "Copier le lien"}
            onClick={copyLink}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10 13.5a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
              <path d="M14 10.5a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
            </svg>
          </button>
        </div>
      </section>

      <Link href={backHref} className="bl-side__back">
        ← {backLabel}
      </Link>
    </div>
  );
}

/** Ajoute la note au journal de lecture quand le lecteur atteint la fin. */
export function ReadMark({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        try {
          const raw = window.localStorage.getItem(READ_STORAGE_KEY);
          const parsed: unknown = raw ? JSON.parse(raw) : [];
          const list = Array.isArray(parsed)
            ? parsed.filter((s): s is string => typeof s === "string")
            : [];
          if (!list.includes(slug)) {
            window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify([...list, slug]));
          }
        } catch {
          // Ignore storage errors
        }
        setDone(true);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [slug]);

  return (
    <div ref={ref} className={`bl-endmark${done ? " is-done" : ""}`} role="status">
      <span className="bl-endmark__check" aria-hidden="true">
        ✓
      </span>
      <p>
        {done
          ? "Fin de la note. Elle est cochée dans votre journal de lecture."
          : "Fin de la note."}
      </p>
    </div>
  );
}
