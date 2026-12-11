"use client";

import {
  catalogProducts,
  fiberStoreAssurances,
  fiberStoreHeader,
  storeCategories,
  storeCategoryColor,
  type CatalogProduct,
  type StoreCategory,
} from "@/content/fiber-store";
import { storeFacts, storePartners } from "@/content/store";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const PAGE_SIZE = 6;
const QUOTE_STORAGE_KEY = "alm_fiber_store_quote";

type QuoteMap = Record<string, number>;

export function FiberStorePage() {
  const searchRef = useRef<HTMLInputElement>(null);
  const catalogTopRef = useRef<HTMLElement>(null);

  const [activeCategory, setActiveCategory] = useState<"Tous" | StoreCategory>("Tous");
  const [query, setQuery] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [quote, setQuote] = useState<QuoteMap>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(QUOTE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") setQuote(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && drawerOpen) {
        setDrawerOpen(false);
        return;
      }
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) {
        return;
      }
      event.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const updateQuote = useCallback((updater: (prev: QuoteMap) => QuoteMap) => {
    setQuote((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const addItem = useCallback(
    (id: string) => {
      updateQuote((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    },
    [updateQuote],
  );

  const setItemQty = useCallback(
    (id: string, qty: number) => {
      updateQuote((prev) => {
        const next = { ...prev };
        if (qty <= 0) {
          delete next[id];
        } else {
          next[id] = qty;
        }
        return next;
      });
    },
    [updateQuote],
  );

  const clearQuote = useCallback(() => {
    updateQuote(() => ({}));
  }, [updateQuote]);

  const matchingSearchAndStock = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogProducts.filter((product) => {
      if (inStockOnly && product.stock !== "stock-dakar") return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.ref.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.specs.some((spec) => spec.toLowerCase().includes(q))
      );
    });
  }, [inStockOnly, query]);

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<StoreCategory, number>;
    for (const cat of storeCategories) counts[cat] = 0;
    for (const item of matchingSearchAndStock) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [matchingSearchAndStock]);

  const filtered = useMemo(() => {
    if (activeCategory === "Tous") return matchingSearchAndStock;
    return matchingSearchAndStock.filter((item) => item.category === activeCategory);
  }, [activeCategory, matchingSearchAndStock]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [currentPage, filtered]);

  const goToPage = useCallback((nextPage: number) => {
    setPage(nextPage);
    catalogTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const quoteEntries = useMemo(() => {
    const entries: { product: CatalogProduct; qty: number }[] = [];
    for (const product of catalogProducts) {
      const qty = quote[product.id];
      if (qty && qty > 0) entries.push({ product, qty });
    }
    return entries;
  }, [quote]);

  const totalUnits = useMemo(
    () => quoteEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [quoteEntries],
  );

  const copyQuoteSummary = useCallback(async () => {
    if (quoteEntries.length === 0) return;
    const text = quoteEntries
      .map((e) => `• ${e.qty}× ${e.product.name} (${e.product.ref} — ${e.product.brand})`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(`Sélection Fiber Store ALM Télécoms :\n${text}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard errors
    }
  }, [quoteEntries]);

  return (
    <main className="fs-page">
      <section className="fs-hero" aria-labelledby="fs-title">
        <div className="fs__container">
          <div className="fs-kicker">
            <p className="fs-pill">
              <span className="fs-pill__icon" aria-hidden="true">
                <i />
              </span>
              {fiberStoreHeader.kicker}
            </p>
            <p className="fs-index">{fiberStoreHeader.index}</p>
          </div>

          <div className="fs-hero__grid">
            <h1 id="fs-title" className="fs-hero__title">
              <span>{fiberStoreHeader.titleStart} </span>
              <em>{fiberStoreHeader.titleAccentTop}</em>
              <em className="fs-hero__break">{fiberStoreHeader.titleAccentBottom}</em>
            </h1>

            <div className="fs-hero__side">
              <p className="fs-hero__intro">{fiberStoreHeader.intro}</p>

              <dl className="fs-facts">
                {storeFacts.map((fact) => (
                  <div key={fact.label} className="fs-fact">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="fs-partners" aria-label="Partenaires officiels">
            <span className="fs-partners__label">Partenaires officiels</span>
            <ul className="fs-partners__list">
              {storePartners.map((partner) => (
                <li key={partner}>{partner}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section ref={catalogTopRef} className="fs-toolbar" aria-label="Filtrer le catalogue">
        <div className="fs__container">
          <div className="fs-toolbar__bar" suppressHydrationWarning>
            <div className="fs-search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16.5 20 20.5" />
              </svg>
              <input
                ref={searchRef}
                type="search"
                value={query}
                placeholder="Rechercher : OTDR, OS2, VIAVI…"
                aria-label="Rechercher un équipement"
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
                  className="fs-search__clear"
                  aria-label="Effacer la recherche"
                  onClick={() => {
                    setQuery("");
                    setPage(1);
                  }}
                >
                  ×
                </button>
              ) : (
                <kbd className="fs-search__kbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>

            <div className="fs-filters" role="group" aria-label="Catégories de matériel">
              <button
                type="button"
                className={`fs-filter${activeCategory === "Tous" ? " is-on" : ""}`}
                aria-pressed={activeCategory === "Tous"}
                suppressHydrationWarning
                onClick={() => {
                  setActiveCategory("Tous");
                  setPage(1);
                }}
              >
                <span className="fs-filter__grid-ico" aria-hidden="true" />
                <span>Tout</span>
                <span className="fs-filter__count">{matchingSearchAndStock.length}</span>
              </button>

              {storeCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`fs-filter${activeCategory === category ? " is-on" : ""}`}
                  aria-pressed={activeCategory === category}
                  suppressHydrationWarning
                  onClick={() => {
                    setActiveCategory(category);
                    setPage(1);
                  }}
                >
                  <span
                    className="fs-filter__dot"
                    style={{ backgroundColor: storeCategoryColor[category] }}
                    aria-hidden="true"
                  />
                  <span>{category}</span>
                  <span className="fs-filter__count">{categoryCounts[category]}</span>
                </button>
              ))}
            </div>

            <div className="fs-actions">
              <button
                type="button"
                className={`fs-stock-btn${inStockOnly ? " is-on" : ""}`}
                aria-pressed={inStockOnly}
                suppressHydrationWarning
                onClick={() => {
                  setInStockOnly((v) => !v);
                  setPage(1);
                }}
              >
                <i aria-hidden="true" />
                Stock Dakar
              </button>

              <button
                type="button"
                className={`fs-basket-btn${totalUnits > 0 ? " has-items" : ""}`}
                suppressHydrationWarning
                onClick={() => setDrawerOpen(true)}
              >
                <span>Devis</span>
                <span className="fs-basket-btn__badge">{totalUnits}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="fs-catalog" aria-label="Catalogue Fiber Store">
        <div className="fs__container">
          {filtered.length === 0 ? (
            <div className="fs-empty">
              <p>Aucune référence ne correspond à vos critères actuels.</p>
              <button
                type="button"
                className="fs-empty__reset"
                onClick={() => {
                  setActiveCategory("Tous");
                  setQuery("");
                  setInStockOnly(false);
                  setPage(1);
                }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <>
              <ul className="fs-grid">
                {paginated.map((product) => {
                  const qty = quote[product.id] ?? 0;
                  return (
                    <li key={product.id} className="fs-card">
                      <div className="fs-card__media">
                        <span
                          className={`fs-stock-tag${
                            product.stock === "stock-dakar" ? " is-dakar" : ""
                          }`}
                        >
                          <i aria-hidden="true" />
                          {product.stock === "stock-dakar" ? "En stock Dakar" : "Import 72 h"}
                        </span>
                        <span className="fs-brand-tag">{product.brand}</span>
                        <Image
                          src={product.image}
                          alt={product.alt}
                          fill
                          quality={90}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="fs-card__img"
                        />
                      </div>

                      <div className="fs-card__body">
                        <div className="fs-meta-top">
                          <span className="fs-cat">
                            <span
                              className="fs-cat__dot"
                              style={{ backgroundColor: storeCategoryColor[product.category] }}
                              aria-hidden="true"
                            />
                            {product.category}
                          </span>
                          <span className="fs-ref">{product.ref}</span>
                        </div>

                        <h2 className="fs-card__title">{product.name}</h2>
                        <p className="fs-card__desc">{product.description}</p>

                        <ul className="fs-specs" aria-label="Caractéristiques clés">
                          {product.specs.map((spec) => (
                            <li key={spec}>{spec}</li>
                          ))}
                        </ul>

                        <div className="fs-card__foot">
                          <span className="fs-price-hint">Sur devis B2B</span>

                          {qty === 0 ? (
                            <button
                              type="button"
                              className="fs-add-btn"
                              onClick={() => addItem(product.id)}
                            >
                              + Ajouter au devis
                            </button>
                          ) : (
                            <div className="fs-stepper" aria-label={`Quantité pour ${product.name}`}>
                              <button
                                type="button"
                                aria-label="Retirer une unité"
                                onClick={() => setItemQty(product.id, qty - 1)}
                              >
                                −
                              </button>
                              <span>{qty}</span>
                              <button
                                type="button"
                                aria-label="Ajouter une unité"
                                onClick={() => setItemQty(product.id, qty + 1)}
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {totalPages > 1 && (
                <nav className="fs-pag" aria-label="Pagination du catalogue">
                  <button
                    type="button"
                    className="fs-pag__btn"
                    disabled={currentPage === 1}
                    onClick={() => goToPage(currentPage - 1)}
                  >
                    ← Précédent
                  </button>

                  <div className="fs-pag__pages">
                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNumber = index + 1;
                      return (
                        <button
                          key={pageNumber}
                          type="button"
                          className={`fs-pag__num${pageNumber === currentPage ? " is-on" : ""}`}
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
                    className="fs-pag__btn"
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

      <section className="fs-assurances" aria-label="Engagements Fiber Store">
        <div className="fs__container">
          <div className="fs-assurances__grid">
            {fiberStoreAssurances.map((item) => (
              <article key={item.code} className="fs-assurance">
                <span className="fs-assurance__code">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="fs-cta">
            <div>
              <p className="fs-cta__kicker">Besoin d’une référence spécifique ?</p>
              <h2>Plus de 1 000 références disponibles sur catalogue constructeur.</h2>
              <p className="fs-cta__text">
                Envoyez-nous votre bordereau de quantités (BOQ) ou votre cahier des charges : nos
                ingénieurs chiffrent et livrent sur Dakar et la sous-région.
              </p>
            </div>
            <div className="fs-cta__actions">
              <Link href="/demander-un-devis" className="fs-cta__btn">
                Demander un devis chiffré →
              </Link>
              <a href="tel:+221788432257" className="fs-cta__tel">
                +221 78 843 22 57
              </a>
            </div>
          </div>
        </div>
      </section>

      {drawerOpen && (
        <div
          className="fs-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Votre sélection de devis"
          onClick={() => setDrawerOpen(false)}
        >
          <aside className="fs-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="fs-drawer__head">
              <div>
                <p className="fs-drawer__kicker">Sélection B2B</p>
                <h2>Votre panier de devis ({totalUnits})</h2>
              </div>
              <button
                type="button"
                className="fs-drawer__close"
                aria-label="Fermer"
                onClick={() => setDrawerOpen(false)}
              >
                ×
              </button>
            </div>

            {quoteEntries.length === 0 ? (
              <div className="fs-drawer__empty">
                <p>Aucun équipement sélectionné pour le moment.</p>
                <p className="fs-drawer__sub">
                  Cliquez sur « + Ajouter au devis » sur les fiches du catalogue pour préparer votre
                  demande.
                </p>
              </div>
            ) : (
              <>
                <ul className="fs-drawer__list">
                  {quoteEntries.map(({ product, qty }) => (
                    <li key={product.id} className="fs-drawer__item">
                      <div>
                        <span className="fs-drawer__ref">
                          {product.ref} · {product.brand}
                        </span>
                        <p className="fs-drawer__name">{product.name}</p>
                      </div>
                      <div className="fs-stepper">
                        <button
                          type="button"
                          aria-label="Retirer une unité"
                          onClick={() => setItemQty(product.id, qty - 1)}
                        >
                          −
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          aria-label="Ajouter une unité"
                          onClick={() => setItemQty(product.id, qty + 1)}
                        >
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="fs-drawer__foot">
                  <div className="fs-drawer__row">
                    <button type="button" className="fs-drawer__ghost" onClick={copyQuoteSummary}>
                      {copied ? "Liste copiée ✓" : "Copier la liste"}
                    </button>
                    <button type="button" className="fs-drawer__ghost" onClick={clearQuote}>
                      Vider
                    </button>
                  </div>
                  <Link
                    href="/demander-un-devis"
                    className="fs-drawer__cta"
                    onClick={() => setDrawerOpen(false)}
                  >
                    Finaliser ma demande de devis →
                  </Link>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
