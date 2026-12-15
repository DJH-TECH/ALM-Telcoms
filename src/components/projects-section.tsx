"use client";

import {
  mapPlaces,
  projectKindsByLocale,
  projectPhasesByLocale,
  projectsByLocale,
  projectsIntroByLocale,
  type Project,
  type ProjectKind,
} from "@/content/projects";
import { useLocale, useLocalized } from "@/lib/locale";
import Image from "next/image";
import { useEffect, useMemo, useState, type MouseEvent } from "react";

type FilterId = "all" | ProjectKind;

export function ProjectsSection() {
  const { locale, t } = useLocale();
  const projectKinds = useLocalized(projectKindsByLocale);
  const projectPhases = useLocalized(projectPhasesByLocale);
  const projects = useLocalized(projectsByLocale);
  const projectsIntro = useLocalized(projectsIntroByLocale);
  const [filter, setFilter] = useState<FilterId>("all");
  const [activeId, setActiveId] = useState(projects[0].id);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [coords, setCoords] = useState<string>(projectsIntro.coords);
  const [split, setSplit] = useState(58);

  useEffect(() => {
    setCoords(projectsIntro.coords);
  }, [locale, projectsIntro.coords]);

  const visible = useMemo(
    () => projects.filter((project) => filter === "all" || project.kind === filter),
    [filter, projects],
  );

  const active = visible.find((project) => project.id === activeId) ?? visible[0] ?? projects[0];

  function matches(project: Project) {
    return filter === "all" || project.kind === filter;
  }

  function moveMap(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const sep = locale === "en" ? "." : ",";
    const lat = (14.82 - y * 0.18).toFixed(4).replace(".", sep);
    const lng = (17.58 - x * 0.2).toFixed(4).replace(".", sep);
    setCoords(`${lat}° N  ·  ${lng}° W`);
  }

  function chooseFilter(next: FilterId) {
    setFilter(next);
    const pool = projects.filter((project) => next === "all" || project.kind === next);
    if (!pool.some((project) => project.id === activeId) && pool[0]) setActiveId(pool[0].id);
  }

  return (
    <section id="projets" className="proj" aria-labelledby="projets-title">
      <div className="proj-wrap">
        <header className="proj-head">
          <div>
            <div className="proj-kicker-row">
              <span className="proj-pill">
                <i />
                {projectsIntro.kicker}
              </span>
              <span className="proj-index">{projectsIntro.index}</span>
            </div>
            <h2 id="projets-title" className="proj-title">
              {projectsIntro.title} <em>{projectsIntro.accent}</em> {projectsIntro.titleEnd}
            </h2>
          </div>
          <div className="proj-aside">
            <p>{projectsIntro.text}</p>
            <p className="proj-stat">
              <b>{projectsIntro.stat}</b>
              <span>{projectsIntro.statLabel}</span>
            </p>
          </div>
        </header>

        <div className="proj-board">
          <div className="proj-map">
            <div className="proj-filters">
              <div className="proj-chips" role="group" aria-label="Types de chantier">
                {projectKinds.map((kind) => {
                  const kindId = kind.id;
                  const count =
                    kindId === "all"
                      ? projects.length
                      : projects.filter((project) => project.kind === kindId).length;
                  return (
                    <button
                      key={kind.id}
                      type="button"
                      className={filter === kind.id ? "is-on" : undefined}
                      aria-pressed={filter === kind.id}
                      onClick={() => chooseFilter(kind.id)}
                    >
                      {kind.label}
                      <b>{count}</b>
                    </button>
                  );
                })}
              </div>
              <p className="proj-coords">{coords}</p>
            </div>

            <div
              className="proj-stage"
              onMouseMove={moveMap}
              onMouseLeave={() => setCoords(projectsIntro.coords)}
            >
              <div className="proj-canvas" aria-hidden="true">
                <span className="proj-rings" />
                <span className="proj-blob is-a" />
                <span className="proj-blob is-b" />
                <span className="proj-blob is-c" />
                <svg className="proj-route" viewBox="0 0 800 460" preserveAspectRatio="none">
                  <path d="M20 250 C 140 210, 180 300, 300 270 S 460 180, 560 240 S 700 300, 790 210" />
                </svg>
                {mapPlaces.map((place) => (
                  <span key={place.label} className="proj-place" style={{ left: `${place.x}%`, top: `${place.y}%` }}>
                    {place.label}
                  </span>
                ))}
                <span className="proj-coast">Corniche</span>
                <span className="proj-compass">N</span>
                <span className="proj-scale">
                  0 <i /> 5 km
                </span>
              </div>
              {projects.map((project, index) => {
                const dim = !matches(project);
                return (
                <button
                  key={project.id}
                  type="button"
                  className={`proj-pin${project.id === active.id ? " is-on" : ""}${project.id === hoverId ? " is-hot" : ""}${dim ? " is-dim" : ""}`}
                  style={{ left: `${project.x}%`, top: `${project.y}%`, ["--d" as string]: index }}
                  aria-label={`${project.code} ${project.title}, ${project.place}`}
                  aria-pressed={project.id === active.id}
                  disabled={dim}
                  onMouseEnter={() => setHoverId(project.id)}
                  onMouseLeave={() => setHoverId((current) => (current === project.id ? null : current))}
                  onFocus={() => setHoverId(project.id)}
                  onBlur={() => setHoverId((current) => (current === project.id ? null : current))}
                  onClick={() => setActiveId(project.id)}
                >
                  <span className="proj-pin-ring" aria-hidden="true" />
                  <span className="proj-pin-ring is-late" aria-hidden="true" />
                  <span className="proj-pin-body"><b>{project.code}</b></span>
                  <span className="proj-pin-tip">{project.title}</span>
                </button>
                );
              })}
            </div>

            <ul className="proj-list">
              {projects.map((project) => {
                const dim = !matches(project);
                return (
                <li key={project.id}>
                  <button
                    type="button"
                    className={`${project.id === active.id ? "is-on" : ""}${project.id === hoverId ? " is-hot" : ""}${dim ? " is-dim" : ""}`}
                    aria-pressed={project.id === active.id}
                    disabled={dim}
                    onMouseEnter={() => setHoverId(project.id)}
                    onMouseLeave={() => setHoverId((current) => (current === project.id ? null : current))}
                    onFocus={() => setHoverId(project.id)}
                    onBlur={() => setHoverId((current) => (current === project.id ? null : current))}
                    onClick={() => setActiveId(project.id)}
                  >
                    <b>{project.code}</b>
                    <span>
                      {project.title}
                      <small>{project.place}</small>
                    </span>
                  </button>
                </li>
                );
              })}
            </ul>
          </div>

          <CaseFile
            project={active}
            total={visible.length}
            split={split}
            onSplit={setSplit}
            projectPhases={projectPhases}
            onStep={(direction) => {
              const list = visible.length ? visible : projects;
              const current = Math.max(0, list.findIndex((item) => item.id === active.id));
              const next = list[(current + direction + list.length) % list.length];
              if (next) setActiveId(next.id);
            }}
          />
        </div>
      </div>
    </section>
  );
}

function CaseFile({
  project,
  total,
  split,
  onSplit,
  onStep,
  projectPhases,
}: {
  project: Project;
  total: number;
  split: number;
  onSplit: (value: number) => void;
  onStep: (direction: -1 | 1) => void;
  projectPhases: readonly string[];
}) {
  const { t } = useLocale();
  const kindLabel: Record<ProjectKind, string> = {
    fibre: t("Fibre", "Fibre"),
    fttx: "FTTx",
    maintenance: t("Maintenance", "Maintenance"),
  };
  const done = project.phase >= projectPhases.length - 1;
  const progress = (project.phase / (projectPhases.length - 1)) * 100;

  return (
    <article className="proj-case" aria-live="polite">
      <p className="proj-case-kicker">
        {t("Dossier", "File")} <b>{project.code}</b> / {String(total).padStart(2, "0")}
      </p>
      <div
        className="proj-compare"
        style={{ ["--split" as string]: `${split}%` }}
      >
        <Image src={project.after} alt="" fill quality={75} sizes="(min-width: 1100px) 520px, 100vw" />
        <Image src={project.before} alt="" fill quality={75} sizes="(min-width: 1100px) 520px, 100vw" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} />
        <span className="proj-compare-tag is-before">{t("Avant", "Before")}</span>
        <span className="proj-compare-tag is-after">{t("Après", "After")}</span>
        <span className="proj-handle" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M9.5 7 5 12l4.5 5M14.5 7 19 12l-4.5 5" />
          </svg>
        </span>
        <span className="proj-hint">{t("Faites glisser pour comparer", "Drag to compare")}</span>
        <label className="proj-split">
          <span className="sr-only">{t("Glisser pour comparer avant et après", "Drag to compare before and after")}</span>
          <input
            type="range"
            min={8}
            max={92}
            value={split}
            onChange={(event) => onSplit(Number(event.target.value))}
          />
        </label>
      </div>
      <p className="proj-meta">
        <span className="proj-where">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1.4a4.3 4.3 0 0 0-4.3 4.3C3.7 9.2 8 14.6 8 14.6s4.3-5.4 4.3-8.9A4.3 4.3 0 0 0 8 1.4Z" />
            <circle cx="8" cy="5.6" r="1.35" />
          </svg>
          {project.place}, {project.area}
        </span>
        <b>{kindLabel[project.kind]}</b>
        <span>{project.year}</span>
      </p>
      <h3>{project.title}</h3>
      <p className="proj-copy">{project.text}</p>
      <dl className="proj-facts">
        <div>
          <dt>{t("Linéaire", "Span")}</dt>
          <dd>{project.value}</dd>
        </div>
        <div>
          <dt>{t("Durée", "Duration")}</dt>
          <dd>{project.duration}</dd>
        </div>
        <div>
          <dt>{t("Périmètre", "Scope")}</dt>
          <dd>{project.scope}</dd>
        </div>
      </dl>
      <div className="proj-phase-head">
        <p>{t("Phase du chantier", "Project phase")}</p>
        <span>
          {done
            ? t("Terminé", "Done")
            : t(`En cours · ${Math.round(progress)}%`, `In progress · ${Math.round(progress)}%`)}
        </span>
      </div>
      <ol className="proj-phases" style={{ ["--phase" as string]: String(progress / 100) }}>
        {projectPhases.map((phase, phaseIndex) => (
          <li key={phase} className={phaseIndex <= project.phase ? "is-on" : undefined}>
            {phase}
          </li>
        ))}
      </ol>
      <div className="proj-case-foot">
        <a className="proj-cta" href="#contact">
          {t("Voir le chantier", "View the site")}
          <i aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" />
            </svg>
          </i>
        </a>
        <div className="proj-steps">
          <button type="button" aria-label={t("Chantier précédent", "Previous site")} disabled={total < 2} onClick={() => onStep(-1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M10 3.5 5.5 8 10 12.5" />
            </svg>
          </button>
          <button type="button" aria-label={t("Chantier suivant", "Next site")} disabled={total < 2} onClick={() => onStep(1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 3.5 10.5 8 6 12.5" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
