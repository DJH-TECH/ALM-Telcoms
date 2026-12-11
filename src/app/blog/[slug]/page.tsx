import "../blog.css";
import {
  ArticleSidebar,
  ReadMark,
  type TocItem,
} from "@/components/blog-article-tools";
import { blogArticles, blogCategoryColor, getBlogArticle } from "@/content/blog";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

function sectionId(heading: string) {
  const slug = heading
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `sec-${slug}`;
}

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) return { title: "Note introuvable — ALM Télécoms" };
  return {
    title: `${article.title} — ALM Télécoms`,
    description: article.excerpt,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) notFound();

  // Le tableau est trié du plus récent au plus ancien.
  const index = blogArticles.findIndex((a) => a.slug === article.slug);
  const older = blogArticles[index + 1];
  const newer = index > 0 ? blogArticles[index - 1] : undefined;

  const related = [
    ...blogArticles.filter((a) => a.slug !== article.slug && a.category === article.category),
    ...blogArticles.filter((a) => a.slug !== article.slug && a.category !== article.category),
  ].slice(0, 3);

  const toc: TocItem[] = article.sections.map((section) => ({
    id: sectionId(section.heading),
    label: section.heading,
  }));

  const color = blogCategoryColor[article.category];

  return (
    <main className="bl-page">
      <article className="bl-art">
        <div className="bl-art__wrap">
          <nav className="bl-crumbs" aria-label="Fil d’Ariane">
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">Notes</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{article.category}</span>
          </nav>

          <header className="bl-art__head">
            <div className="bl-meta-top">
              <span className="bl-cat">
                <span className="bl-cat__dot" style={{ backgroundColor: color }} aria-hidden="true" />
                {article.category}
              </span>
              <span className="bl-code">{article.code}</span>
            </div>

            <h1 className="bl-art__title">{article.title}</h1>
            <p className="bl-art__lead">{article.excerpt}</p>
          </header>

          <dl className="bl-sheet">
            <div className="bl-sheet__author">
              <dt>Rédigé par</dt>
              <dd>
                <span className="bl-avatar" aria-hidden="true">
                  {article.author.initials}
                </span>
                {article.author.name}
              </dd>
            </div>
            <div>
              <dt>Publié le</dt>
              <dd>{article.date}</dd>
            </div>
            <div>
              <dt>Lecture</dt>
              <dd>{article.readTime}</dd>
            </div>
            <div>
              <dt>Référence</dt>
              <dd>{article.code}</dd>
            </div>
          </dl>

          <div className="bl-art__layout">
            <aside className="bl-art__aside">
              <ArticleSidebar
                items={toc}
                bodyId="bl-article-body"
                title={article.title}
                readMinutes={article.readMinutes}
                backHref="/blog"
                backLabel="Retour aux notes"
              />
            </aside>

            <div id="bl-article-body" className="bl-art__body">
              <figure className="bl-figure">
                <div className="bl-art__media">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="bl-feat__img"
                    priority
                  />
                </div>
                <figcaption>
                  <span>Fig. 01</span> {article.imageAlt}
                </figcaption>
              </figure>

              {article.sections.map((section) => (
                <section
                  key={section.heading}
                  id={sectionId(section.heading)}
                  className="bl-art__sec"
                >
                  <h2>{section.heading}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}

              <ReadMark slug={article.slug} />

              <section className="bl-authorcard" aria-labelledby="bl-author-name">
                <span className="bl-avatar bl-avatar--lg" aria-hidden="true">
                  {article.author.initials}
                </span>
                <div>
                  <p className="bl-authorcard__kicker">Rédigé par</p>
                  <h3 id="bl-author-name">{article.author.name}</h3>
                  <p className="bl-authorcard__role">{article.author.role}</p>
                  <p className="bl-authorcard__bio">
                    Un des ingénieurs d’ALM Télécoms ayant réalisé les travaux. Chaque note
                    est rédigée par une personne présente sur le terrain.
                  </p>
                  <Link href="/blog" className="bl-authorcard__link">
                    Toutes les notes →
                  </Link>
                </div>
              </section>

              <nav className="bl-pn" aria-label="Notes voisines">
                {older ? (
                  <Link href={`/blog/${older.slug}`} className="bl-pn__link">
                    <span className="bl-pn__thumb">
                      <Image src={older.image} alt="" fill sizes="88px" className="bl-card__img" />
                    </span>
                    <span className="bl-pn__text">
                      <span className="bl-pn__label">← Note précédente</span>
                      <strong>{older.title}</strong>
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {newer ? (
                  <Link href={`/blog/${newer.slug}`} className="bl-pn__link bl-pn__link--next">
                    <span className="bl-pn__thumb">
                      <Image src={newer.image} alt="" fill sizes="88px" className="bl-card__img" />
                    </span>
                    <span className="bl-pn__text">
                      <span className="bl-pn__label">Note suivante →</span>
                      <strong>{newer.title}</strong>
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            </div>
          </div>

          <div className="bl-art__cta">
            <div>
              <h3>Un projet fibre, audit ou maintenance ?</h3>
              <p>Nos ingénieurs vous répondent sous 24 h ouvrées depuis Dakar.</p>
            </div>
            <Link href="/demander-un-devis" className="bl-art__btn">
              Demander un devis →
            </Link>
          </div>
        </div>
      </article>

      <section className="bl-related" aria-labelledby="bl-related-title">
        <div className="bl__container">
          <h2 id="bl-related-title" className="bl-related__title">
            Autres notes du bureau d’études
          </h2>
          <ul className="bl-grid">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/blog/${item.slug}`} className="bl-card">
                  <div className="bl-card__media">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="bl-card__img"
                    />
                  </div>
                  <div className="bl-card__body">
                    <div className="bl-meta-top">
                      <span className="bl-cat">
                        <span
                          className="bl-cat__dot"
                          style={{ backgroundColor: blogCategoryColor[item.category] }}
                          aria-hidden="true"
                        />
                        {item.category}
                      </span>
                      <span className="bl-code">{item.code}</span>
                    </div>
                    <h3 className="bl-card__title">{item.title}</h3>
                    <p className="bl-card__excerpt">{item.excerpt}</p>
                    <div className="bl-card__foot">
                      <div className="bl-author">
                        <span className="bl-avatar" aria-hidden="true">
                          {item.author.initials}
                        </span>
                        <span className="bl-author__name">{item.author.name}</span>
                      </div>
                      <span>
                        {item.date} · {item.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
