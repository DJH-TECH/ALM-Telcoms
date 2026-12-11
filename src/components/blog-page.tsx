"use client";

import {
  blogArticles,
  blogCategories,
  blogCategoryColor,
  blogHeader,
  type BlogCategory,
} from "@/content/blog";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type SortMode = "recent" | "oldest" | "shortest" | "longest";

const READ_STORAGE_KEY = "alm_blog_read_slugs";
const PAGE_SIZE = 6;

export function BlogPage() {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const gridTopRef = useRef<HTMLElement>(null);

  const [activeCategory, setActiveCategory] = useState<"Tous" | BlogCategory>("Tous");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("recent");
  const [page, setPage] = useState(1);
  const [readSlugs, setReadSlugs] = useState<string[]>([]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(READ_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setReadSlugs(parsed.filter((s): s is string => typeof s === "string"));
          }
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) {
        return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const markRead = useCallback((slug: string) => {
    setReadSlugs((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      try {
        window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const featured = useMemo(
    () => blogArticles.find((article) => article.featured) ?? blogArticles[0],
    [],
  );

  const matchingQuery = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return blogArticles;
    return blogArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.code.toLowerCase().includes(q) ||
        article.author.name.toLowerCase().includes(q),
    );
  }, [query]);

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<BlogCategory, number>;
    for (const cat of blogCategories) counts[cat] = 0;
    for (const article of matchingQuery) {
      counts[article.category] = (counts[article.category] ?? 0) + 1;
    }
    return counts;
  }, [matchingQuery]);

  const showFeatured = activeCategory === "Tous" && !query.trim() && sort === "recent";

  const filtered = useMemo(() => {
    const list = matchingQuery.filter((article) => {
      if (showFeatured && article.slug === featured.slug) return false;
      if (activeCategory !== "Tous" && article.category !== activeCategory) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "recent") return b.publishedAt.localeCompare(a.publishedAt);
      if (sort === "oldest") return a.publishedAt.localeCompare(b.publishedAt);
      if (sort === "shortest") return a.readMinutes - b.readMinutes;
      return b.readMinutes - a.readMinutes;
    });
  }, [activeCategory, featured.slug, matchingQuery, showFeatured, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [currentPage, filtered]);

  const goToPage = useCallback((nextPage: number) => {
    setPage(nextPage);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const readCount = useMemo(
    () => blogArticles.filter((a) => readSlugs.includes(a.slug)).length,
    [readSlugs],
  );

  return (
    <main className="bl-page">
      <section className="bl-hero" aria-labelledby="blog-title">
        <div className="bl__container">
          <div className="bl-kicker">
            <p className="bl-pill">
              <span className="bl-pill__icon" aria-hidden="true">
                <i />
              </span>
              {blogHeader.kicker}
            </p>
            <p className="bl-index">{blogHeader.index}</p>
          </div>

          <div className="bl-hero__grid">
            <h1 id="blog-title" className="bl-hero__title">
              <span>{blogHeader.titleStart} </span>
              <em>{blogHeader.titleAccentTop}</em>
              <em className="bl-hero__break">{blogHeader.titleAccentBottom}</em>
            </h1>

            <div className="bl-hero__side">
              <p className="bl-hero__intro">{blogHeader.intro}</p>

              <div className="bl-log" aria-label="Votre journal de lecture">
                <span className="bl-log__label">Votre journal de lecture</span>
                <span className="bl-log__dots" aria-hidden="true">
                  {blogArticles.map((article) => {
                    const isRead = readSlugs.includes(article.slug);
                    return (
                      <span
                        key={article.slug}
                        className={`bl-log__dot${isRead ? " is-read" : ""}`}
                        title={article.title}
                      />
                    );
                  })}
                </span>
                <span className="bl-log__count">
                  {readCount} / {blogArticles.length} lectures
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bl-toolbar" aria-label="Rechercher, filtrer et trier les notes">
        <div className="bl__container">
          <div className="bl-toolbar__bar" suppressHydrationWarning>
            <div className="bl-search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16.5 20 20.5" />
              </svg>
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                placeholder="Rechercher : OTDR, FTTH, soudeuse…"
                aria-label="Rechercher une note"
                data-form-type="other"
                suppressHydrationWarning
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
              />
              {query ? (
                <button
                  type="button"
                  className="bl-search__clear"
                  aria-label="Effacer la recherche"
                  onClick={() => setQuery("")}
                >
                  ×
                </button>
              ) : (
                <kbd className="bl-search__kbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>

            <div className="bl-filters" role="group" aria-label="Catégories">
              <button
                type="button"
                className={`bl-filter${activeCategory === "Tous" ? " is-on" : ""}`}
                aria-pressed={activeCategory === "Tous"}
                suppressHydrationWarning
                onClick={() => {
                  setActiveCategory("Tous");
                  setPage(1);
                }}
              >
                <span className="bl-filter__grid-ico" aria-hidden="true" />
                <span>Tout</span>
                <span className="bl-filter__count">{matchingQuery.length}</span>
              </button>

              {blogCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`bl-filter${activeCategory === category ? " is-on" : ""}`}
                  aria-pressed={activeCategory === category}
                  suppressHydrationWarning
                  onClick={() => {
                    setActiveCategory(category);
                    setPage(1);
                  }}
                >
                  <span
                    className="bl-filter__dot"
                    style={{ backgroundColor: blogCategoryColor[category] }}
                    aria-hidden="true"
                  />
                  <span>{category}</span>
                  <span className="bl-filter__count">{categoryCounts[category]}</span>
                </button>
              ))}
            </div>

            <div className="bl-sort">
              <label htmlFor="bl-sort-select" className="bl-sort__label">
                Trier
              </label>
              <div className="bl-sort__wrap">
                <select
                  id="bl-sort-select"
                  className="bl-sort__select"
                  value={sort}
                  suppressHydrationWarning
                  onChange={(event) => {
                    setSort(event.target.value as SortMode);
                    setPage(1);
                  }}
                >
                  <option value="recent">Plus récent</option>
                  <option value="oldest">Plus ancien</option>
                  <option value="shortest">Lecture courte</option>
                  <option value="longest">Lecture longue</option>
                </select>
                <svg className="bl-sort__chev" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 6.2 8 10l4-3.8" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showFeatured && (
        <section className="bl-featured" aria-label="Sélection de l’éditeur">
          <div className="bl__container">
            <Link
              href={`/blog/${featured.slug}`}
              className="bl-feat"
              onClick={() => markRead(featured.slug)}
            >
              <div className="bl-feat__media">
                <span className="bl-feat__badge">Sélection de l’éditeur</span>
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="bl-feat__img"
                    priority
                  />
              </div>

              <div className="bl-feat__body">
                <div>
                  <div className="bl-meta-top">
                    <span className="bl-cat">
                      <span
                        className="bl-cat__dot"
                        style={{ backgroundColor: blogCategoryColor[featured.category] }}
                        aria-hidden="true"
                      />
                      {featured.category}
                    </span>
                    <span className="bl-code">{featured.code}</span>
                  </div>
                  <h2 className="bl-feat__title">{featured.title}</h2>
                  <p className="bl-feat__excerpt">{featured.excerpt}</p>
                </div>

                <div className="bl-feat__foot">
                  <div className="bl-author">
                    <span className="bl-avatar" aria-hidden="true">
                      {featured.author.initials}
                    </span>
                    <span className="bl-author__name">{featured.author.name}</span>
                    <span className="bl-author__dot">·</span>
                    <span>{featured.date}</span>
                    <span className="bl-author__dot">·</span>
                    <span>{featured.readTime}</span>
                  </div>
                  <span className="bl-read-link">Lire la note →</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section ref={gridTopRef} className="bl-grid-sec" aria-label="Toutes les notes">
        <div className="bl__container">
          {filtered.length === 0 ? (
            <div className="bl-empty">
              <p>Aucune note ne correspond à votre recherche.</p>
              <button
                type="button"
                className="bl-empty__reset"
                onClick={() => {
                  setActiveCategory("Tous");
                  setQuery("");
                  setSort("recent");
                  setPage(1);
                }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <>
              <ul className="bl-grid">
                {paginated.map((article) => {
                  const isRead = readSlugs.includes(article.slug);
                  return (
                    <li key={article.slug}>
                      <Link
                        href={`/blog/${article.slug}`}
                        className="bl-card"
                        onClick={() => markRead(article.slug)}
                      >
                        <div className="bl-card__media">
                          {isRead && <span className="bl-card__read">Lu</span>}
                          <Image
                            src={article.image}
                            alt={article.imageAlt}
                            fill
                            quality={90}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="bl-card__img"
                          />
                        </div>
                        <div className="bl-card__body">
                          <div className="bl-meta-top">
                            <span className="bl-cat">
                              <span
                                className="bl-cat__dot"
                                style={{ backgroundColor: blogCategoryColor[article.category] }}
                                aria-hidden="true"
                              />
                              {article.category}
                            </span>
                            <span className="bl-code">{article.code}</span>
                          </div>
                          <h3 className="bl-card__title">{article.title}</h3>
                          <p className="bl-card__excerpt">{article.excerpt}</p>
                          <div className="bl-card__foot">
                            <div className="bl-author">
                              <span className="bl-avatar" aria-hidden="true">
                                {article.author.initials}
                              </span>
                              <span className="bl-author__name">{article.author.name}</span>
                            </div>
                            <span>
                              {article.date} · {article.readTime}
                            </span>
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {totalPages > 1 && (
                <nav className="bl-pag" aria-label="Pagination des notes">
                  <button
                    type="button"
                    className="bl-pag__btn"
                    disabled={currentPage === 1}
                    onClick={() => goToPage(currentPage - 1)}
                  >
                    ← Précédent
                  </button>

                  <div className="bl-pag__pages">
                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNumber = index + 1;
                      return (
                        <button
                          key={pageNumber}
                          type="button"
                          className={`bl-pag__num${pageNumber === currentPage ? " is-on" : ""}`}
                          aria-current={pageNumber === currentPage ? "page" : undefined}
                          onClick={() => goToPage(pageNumber)}
                        >
                          {pageNumber}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    className="bl-pag__btn"
                    disabled={currentPage === totalPages}
                    onClick={() => goToPage(currentPage + 1)}
                  >
                    Suivant →
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
