"use client";

import { useLocale } from "@/lib/locale";
import { useLayoutEffect, useRef } from "react";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

const TERRAIN_VIDEO = "/terrain-alm.webm";

function ensureTerrainSrc(video: HTMLVideoElement) {
  if (video.getAttribute("src")) return;
  video.preload = "metadata";
  video.src = TERRAIN_VIDEO;
}

export function ReelSection() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const pin = section.querySelector<HTMLElement>(".reel-pin");
    const stage = section.querySelector<HTMLElement>(".reel-stage");
    if (!pin || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const narrow = window.matchMedia("(max-width: 720px)");
    if (!reduced) section.classList.add("is-pinned");

    let w0 = 0;
    let h0 = 0;
    let titleW = 0;

    const media = section.querySelector(".reel-photo");
    const video = media instanceof HTMLVideoElement ? media : null;
    const arm = new IntersectionObserver(
      (entries) => {
        if (!video || !entries[0]?.isIntersecting || video.getAttribute("src")) return;
        ensureTerrainSrc(video);
        arm.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    if (video) arm.observe(stage);
    const seen = new IntersectionObserver(
      (entries) => {
        if (!video) return;
        if (entries[0]?.isIntersecting) {
          ensureTerrainSrc(video);
          video.play().catch(() => undefined);
        } else video.pause();
      },
      { threshold: 0.08 },
    );
    seen.observe(stage);

    const ac = new AbortController();
    const opt = { signal: ac.signal };
    const chapters = [...section.querySelectorAll<HTMLButtonElement>(".reel-chapter")];
    const starts = chapters.map((chapter) => Number(chapter.dataset.at) || 0);
    const timecode = section.querySelector<HTMLElement>("[data-reel-tc]");
    const pad = (value: number) => String(value).padStart(2, "0");
    const drawTime = () => {
      if (!video?.duration) return;
      const time = video.currentTime;
      const whole = Math.floor(time);
      const fraction = time / video.duration;
      if (timecode) {
        timecode.textContent = `00:${pad(Math.floor(whole / 60))}:${pad(whole % 60)}:${pad(Math.floor((time % 1) * 25))}`;
      }
      chapters.forEach((chapter, index) => {
        const from = starts[index];
        const to = index + 1 < starts.length ? starts[index + 1] : 1;
        const amount = clamp((fraction - from) / (to - from), 0, 1);
        chapter.style.setProperty("--cp", amount.toFixed(3));
        const active = fraction >= from && (index === starts.length - 1 || fraction < to);
        chapter.classList.toggle("is-active", active);
      });
    };
    const toggleVideo = () => {
      if (!video) return;
      ensureTerrainSrc(video);
      if (video.paused) video.play().catch(() => undefined);
      else video.pause();
    };
    video?.addEventListener("timeupdate", drawTime, opt);
    video?.addEventListener("loadedmetadata", drawTime, opt);
    video?.addEventListener("play", () => section.classList.remove("is-paused"), opt);
    video?.addEventListener("pause", () => section.classList.add("is-paused"), opt);
    section.querySelectorAll<HTMLButtonElement>("[data-reel-toggle]").forEach((button) => {
      button.addEventListener("click", toggleVideo, opt);
    });
    chapters.forEach((chapter, index) => {
      chapter.addEventListener(
        "click",
        () => {
          if (!video?.duration) return;
          video.currentTime = starts[index] * video.duration + 0.02;
          video.play().catch(() => undefined);
        },
        opt,
      );
    });

    if (reduced) {
      return () => {
        ac.abort();
        arm.disconnect();
        seen.disconnect();
      };
    }

    const measure = () => {
      const vw = stage.clientWidth;
      const viewH = window.innerHeight;
      if (narrow.matches) {
        w0 = Math.min(vw * 0.78, 420);
        h0 = Math.min(viewH * 0.46, w0 * 1.2);
      } else {
        w0 = clamp(vw * 0.36, 300, 680);
        h0 = Math.min(w0 * 1.25, viewH - 150);
      }
      section.style.setProperty("--w0", `${w0}px`);
      section.style.setProperty("--h0", `${h0}px`);
      const words = [...section.querySelectorAll<HTMLElement>(".reel-word")];
      const widest = words.sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)[0];
      if (widest && !narrow.matches) {
        const size = parseFloat(getComputedStyle(widest).fontSize) || 32;
        const width = widest.getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(section).getPropertyValue("--reel-gap")) || 48;
        const room = Math.max(96, (vw - w0) / 2 - gap - 12);
        if (width > 8) {
          const next = clamp((size * room) / width, 32, 156);
          section.style.setProperty("--fs", `${next.toFixed(1)}px`);
          titleW = width * (next / size);
        }
      }
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      const viewH = window.innerHeight;
      const total = pin.offsetHeight - viewH;
      const top = pin.getBoundingClientRect().top;
      const progress = total > 0 ? clamp(-top / total, 0, 1) : 1;
      const opened = ease(clamp(progress / 0.62, 0, 1));
      const compact = Math.min(viewH - 8, h0 + (narrow.matches ? 96 : 172));
      stage.style.height = `${(compact + (viewH - compact) * opened).toFixed(1)}px`;
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const side = ((vw - w0) / 2) * (1 - opened);
      const edge = ((vh - h0) / 2) * (1 - opened);
      const shift = 6 * (1 - opened);
      const hud = clamp((progress - 0.55) / 0.2, 0, 1);
      const style = section.style;
      style.setProperty("--dy", `${shift.toFixed(1)}px`);
      style.setProperty("--cl", `${side.toFixed(1)}px`);
      style.setProperty("--cr", `${side.toFixed(1)}px`);
      style.setProperty("--ct", `${(edge + shift).toFixed(1)}px`);
      style.setProperty("--cb", `${(edge - shift).toFixed(1)}px`);
      style.setProperty("--rt", `${((w0 / 2) * (1 - opened)).toFixed(1)}px`);
      style.setProperty("--rb", `${(28 * (1 - opened)).toFixed(1)}px`);
      style.setProperty("--vs", "1");
      const leave = clamp(opened / 0.24, 0, 1);
      const gap = parseFloat(getComputedStyle(section).getPropertyValue("--reel-gap")) || 48;
      const safe = titleW > 8 ? Math.max(0, (vw - w0) / 2 - gap - titleW - 8) : 0;
      style.setProperty("--wx", `${(safe * leave).toFixed(1)}px`);
      style.setProperty("--wy", `${(opened * vh * 0.45).toFixed(1)}px`);
      style.setProperty("--wo", (1 - clamp(opened / 0.16, 0, 1)).toFixed(3));
      style.setProperty("--tag", (1 - clamp(progress / 0.12, 0, 1)).toFixed(3));
      style.setProperty("--hud", hud.toFixed(3));
      const cover = opened > 0.45;
      section.classList.toggle("is-hud", hud > 0.5);
      section.classList.toggle("is-cover", cover);
      const header = document.querySelector<HTMLElement>(".site-header");
      if (header) {
        const services = document.getElementById("services")?.getBoundingClientRect();
        const servicesInside = !!services && services.top <= 160 && services.bottom > 180;
        const reel = section.getBoundingClientRect();
        const reelInside = reel.top < window.innerHeight * 0.5 && reel.bottom > 100;
        const equipe = document.getElementById("equipe")?.getBoundingClientRect();
        const teamInside = !!equipe && equipe.top <= 160 && equipe.bottom > 180;
        header.classList.toggle("is-away", servicesInside || reelInside || teamInside);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    document.fonts?.ready.then(() => {
      if (ac.signal.aborted) return;
      measure();
      onScroll();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      ac.abort();
      arm.disconnect();
      seen.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="terrain"
      className="reel is-paused"
      aria-labelledby="reel-title"
    >
      <div className="reel-pin">
        <div className="reel-stage">
          <h2 id="reel-title" className="reel-title">
            <span className="reel-word is-l">{t("Venez nous", "Come see us")}</span>
            <span className="reel-word is-r">{t("voir au travail", "at work")}</span>
          </h2>
          <span className="reel-tag is-top">
            <i />
            Zone B · Dakar
          </span>
          <span className="reel-tag is-bottom">
            {t("Défilez pour voir le terrain", "Scroll to see the field")} <b>↓</b>
          </span>
          <div className="reel-frame">
            <video
              className="reel-photo"
              poster="/terrain-poster.jpg"
              muted
              playsInline
              loop
              preload="none"
              aria-label={t(
                "Équipe ALM Telecoms au travail, à Dakar",
                "ALM Telecoms team at work in Dakar",
              )}
            />
            <div className="reel-shade" aria-hidden="true" />
            <div className="reel-hud">
              <span className="reel-corner is-tl" aria-hidden="true" />
              <span className="reel-corner is-tr" aria-hidden="true" />
              <span className="reel-corner is-bl" aria-hidden="true" />
              <span className="reel-corner is-br" aria-hidden="true" />
              <span className="reel-thirds" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <div className="reel-hud-top">
                <div className="reel-rec">
                  <span>
                    <i />
                    Rec
                  </span>
                  <b data-reel-tc>00:00:00:00</b>
                  <small>Zone B · Dakar</small>
                </div>
                <div className="reel-hud-tools">
                  <small>Fibre · FTTx · Dakar</small>
                  <button
                    type="button"
                    data-reel-toggle
                    aria-label={t("Lecture ou pause", "Play or pause")}
                  >
                    <svg className="is-pause" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14M16 5v14" />
                    </svg>
                    <svg className="is-play" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 5v14l12-7z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="reel-hud-bottom">
                <div className="reel-caption">
                  <span>{t("Sur le terrain · Dakar", "On site · Dakar")}</span>
                  <p>
                    {t("De la première étude", "From the first study")}
                    <br />
                    {t("au raccordement.", "to the handover.")}
                  </p>
                </div>
                <button
                  type="button"
                  className="reel-play"
                  data-reel-toggle
                  aria-label={t("Lire la vidéo du terrain", "Play the field video")}
                >
                  <svg className="reel-play-ring" viewBox="0 0 120 120" aria-hidden="true">
                    <defs>
                      <path id="reel-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
                    </defs>
                    <text>
                      <textPath href="#reel-circle" textLength="276" lengthAdjust="spacing">
                        {t("TERRAIN · DAKAR · FIBRE · ALM ·", "FIELD · DAKAR · FIBRE · ALM ·")}
                      </textPath>
                    </text>
                  </svg>
                  <span className="reel-play-core" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5.5v13l10.5-6.5z" />
                    </svg>
                  </span>
                </button>
                <div className="reel-chapters" role="group" aria-label={t("Étapes", "Stages")}>
                  <button type="button" className="reel-chapter" data-at="0">
                    <i />
                    <b>01</b>
                    <span>{t("Étude", "Study")}</span>
                  </button>
                  <button type="button" className="reel-chapter" data-at="0.25">
                    <i />
                    <b>02</b>
                    <span>{t("Installation", "Installation")}</span>
                  </button>
                  <button type="button" className="reel-chapter" data-at="0.5">
                    <i />
                    <b>03</b>
                    <span>{t("Mesure", "Testing")}</span>
                  </button>
                  <button type="button" className="reel-chapter" data-at="0.75">
                    <i />
                    <b>04</b>
                    <span>{t("Suivi", "Follow-up")}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
