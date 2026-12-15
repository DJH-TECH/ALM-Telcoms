"use client";

import { voiceNotesByLocale, voicesIntroByLocale } from "@/content/voices";
import { useLocale, useLocalized } from "@/lib/locale";
import { useEffect, useMemo, useRef, useState } from "react";

const SPEEDS = [1, 1.5, 2] as const;

const PITCH: Record<string, number> = {
  fall: 1,
  diallo: 1,
  ndiaye: 1,
  ba: 1,
  sow: 1,
};

const VOICE_NAME: Record<string, string> = {
  fall: "Hortense",
  diallo: "Paul",
  ndiaye: "Julie",
  ba: "Paul",
  sow: "Hortense",
};

function voiceFor(id: string, locale: "fr" | "en") {
  const voices = window.speechSynthesis.getVoices();
  const wanted = VOICE_NAME[id];
  const prefix = locale === "en" ? "en" : "fr";
  return (
    voices.find((voice) => voice.lang.toLowerCase().startsWith(prefix) && voice.name.includes(wanted)) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith(prefix)) ||
    null
  );
}

function sentencesOf(text: string) {
  const parts = text.match(/[^.!?…]+[.!?…]*/g);
  return (parts ?? [text]).map((part) => part.trim()).filter(Boolean);
}

function formatTime(seconds: number) {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function hashSeed(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 1000) / 1000;
  };
}

function waveHeights(text: string, count: number) {
  const random = hashSeed(text);
  return Array.from({ length: count }, (_, index) => {
    const envelope = 0.45 + 0.55 * Math.sin((Math.PI * (index + 0.5)) / count);
    const height = Math.min(100, Math.max(8, (0.25 + random() * 0.75) * envelope * 100));
    return Math.round(height * 100) / 100;
  });
}

function quoteWords(text: string) {
  const parts = text.split(/\s+/).filter(Boolean);
  let total = 0;
  const ends = parts.map((word) => {
    const pause = /[.!?…]$/.test(word) ? 5 : /[,;:—–-]$/.test(word) ? 2.5 : 0;
    total += word.length + 1 + pause;
    return total;
  });
  return parts.map((word, index) => ({
    word,
    start: index === 0 ? 0 : ends[index - 1] / total,
    end: ends[index] / total,
  }));
}

export function VoicesSection() {
  const { locale, t } = useLocale();
  const voicesIntro = useLocalized(voicesIntroByLocale);
  const voiceNotes = useLocalized(voiceNotesByLocale);
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [idle, setIdle] = useState(true);
  const [switching, setSwitching] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [heard, setHeard] = useState<string[]>([]);
  const [bars, setBars] = useState(72);
  const playerRef = useRef<HTMLElement>(null);
  const timeRef = useRef(0);
  const indexRef = useRef(0);
  const playingRef = useRef(false);
  const speedRef = useRef(0);
  const durationRef = useRef<number>(voiceNotes[0].duration);
  const inViewRef = useRef(true);
  const switchTimer = useRef<number | null>(null);
  const advanceTimer = useRef<number | null>(null);
  const speakId = useRef(0);
  const clockRef = useRef<number | null>(null);
  const stopSpeechRef = useRef<() => void>(() => {});

  const note = voiceNotes[index];
  const words = useMemo(() => quoteWords(note.quote), [note.quote]);
  const heights = useMemo(() => waveHeights(note.quote, bars), [note.quote, bars]);
  const progress = note.duration ? Math.min(1, time / note.duration) : 0;
  const playedBars = Math.round(progress * heights.length);
  const unread = voiceNotes.length - heard.length;
  const speed = SPEEDS[speedIndex];

  useEffect(() => {
    indexRef.current = index;
    durationRef.current = note.duration;
  }, [index, note.duration]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    speedRef.current = speedIndex;
  }, [speedIndex]);

  useEffect(() => {
    const measure = () => setBars(window.innerWidth < 640 ? 42 : 72);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          stopSpeechRef.current();
          playingRef.current = false;
          setPlaying(false);
          if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(player);
    const onHide = () => {
      if (!document.hidden) return;
      stopSpeechRef.current();
      playingRef.current = false;
      setPlaying(false);
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  useEffect(() => {
    if (!window.speechSynthesis) return;
    const loadVoices = () => window.speechSynthesis.getVoices();
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      if (switchTimer.current) window.clearTimeout(switchTimer.current);
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
      stopSpeechRef.current();
    };
  }, []);

  function markHeard(id: string) {
    setHeard((current) => (current.includes(id) ? current : [...current, id]));
  }

  function clearClock() {
    if (clockRef.current) {
      window.clearInterval(clockRef.current);
      clockRef.current = null;
    }
  }

  function stopSpeech() {
    speakId.current += 1;
    clearClock();
    window.speechSynthesis.cancel();
  }

  stopSpeechRef.current = stopSpeech;

  function finishSpeech(id: number) {
    if (id !== speakId.current) return;
    clearClock();
    timeRef.current = durationRef.current;
    setTime(durationRef.current);
    playingRef.current = false;
    setPlaying(false);
    setIdle(true);
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => {
      if (inViewRef.current) openNote((indexRef.current + 1) % voiceNotes.length, true);
    }, 1600);
  }

  function startSpeech(noteIndex: number, ratio: number) {
    const synth = window.speechSynthesis;
    const wasSpeaking = synth.speaking || synth.pending;
    const current = voiceNotes[noteIndex];
    const words = current.quote.split(/\s+/).filter(Boolean);
    const from = ratio >= 0.98 ? 0 : Math.min(words.length - 1, Math.max(0, Math.floor(ratio * words.length)));
    if (from === 0) {
      timeRef.current = 0;
      setTime(0);
    }
    stopSpeech();
    const id = speakId.current;
    const chunks = sentencesOf(words.slice(from).join(" "));
    const chunkStarts: number[] = [];
    let cursor = from;
    chunks.forEach((chunk) => {
      chunkStarts.push(cursor);
      cursor += chunk.split(/\s+/).filter(Boolean).length;
    });
    let gotBoundary = false;

    const speakChunk = (chunkIndex: number) => {
      if (id !== speakId.current) return;
      if (chunkIndex >= chunks.length) {
        finishSpeech(id);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(chunks[chunkIndex]);
      utterance.lang = locale === "en" ? "en-GB" : "fr-FR";
      utterance.rate = SPEEDS[speedRef.current];
      utterance.pitch = PITCH[current.id] ?? 1;
      utterance.volume = 1;
      const voice = voiceFor(current.id, locale);
      if (voice) utterance.voice = voice;
      utterance.onboundary = (event) => {
        if (id !== speakId.current) return;
        if (event.name && event.name !== "word") return;
        gotBoundary = true;
        const local = chunks[chunkIndex].slice(0, event.charIndex).trim().split(/\s+/).filter(Boolean).length;
        const absolute = Math.min(words.length, chunkStarts[chunkIndex] + local);
        const next = (absolute / words.length) * current.duration;
        timeRef.current = next;
        setTime(next);
      };
      utterance.onend = () => speakChunk(chunkIndex + 1);
      utterance.onerror = () => {
        if (id !== speakId.current) return;
        if (!gotBoundary) return;
      };
      synth.speak(utterance);
    };

    if (wasSpeaking) window.setTimeout(() => speakChunk(0), 60);
    else speakChunk(0);
    let last = performance.now();
    clockRef.current = window.setInterval(() => {
      if (id !== speakId.current || gotBoundary) return;
      const now = performance.now();
      const step = ((now - last) / 1000) * SPEEDS[speedRef.current];
      last = now;
      const next = Math.min(current.duration * 0.98, timeRef.current + step);
      timeRef.current = next;
      setTime(next);
    }, 200);
  }

  function openNote(next: number, autoplay: boolean) {
    if (switchTimer.current) window.clearTimeout(switchTimer.current);
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    stopSpeech();
    playingRef.current = false;
    setPlaying(false);
    setSwitching(true);
    switchTimer.current = window.setTimeout(() => {
      indexRef.current = next;
      durationRef.current = voiceNotes[next].duration;
      timeRef.current = 0;
      setIndex(next);
      setTime(0);
      setIdle(!autoplay);
      setSwitching(false);
      if (autoplay) {
        markHeard(voiceNotes[next].id);
        playingRef.current = true;
        setPlaying(true);
        startSpeech(next, 0);
      }
    }, 280);
  }

  function togglePlay() {
    if (playingRef.current) {
      stopSpeech();
      playingRef.current = false;
      setPlaying(false);
      return;
    }
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    if (timeRef.current >= note.duration) {
      timeRef.current = 0;
      setTime(0);
    }
    setIdle(false);
    markHeard(note.id);
    playingRef.current = true;
    setPlaying(true);
    startSpeech(indexRef.current, note.duration ? timeRef.current / note.duration : 0);
  }

  function seek(ratio: number) {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    const next = Math.min(1, Math.max(0, ratio)) * note.duration;
    timeRef.current = next;
    setTime(next);
    setIdle(false);
    if (playingRef.current) startSpeech(indexRef.current, ratio);
  }

  function scrub(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    seek((event.clientX - rect.left) / rect.width);
  }

  return (
    <section id="avis" className={playing ? "vox is-playing" : "vox"} aria-labelledby="avis-title">
      <div className="vox-wrap">
        <header className="vox-head">
          <div>
            <div className="vox-kicker">
              <span>
                <i aria-hidden="true" />
                {voicesIntro.kicker}
              </span>
              <b>{voicesIntro.index}</b>
            </div>
            <h2 id="avis-title">
              {voicesIntro.title} <em>{voicesIntro.accent}</em>
            </h2>
          </div>
          <div className="vox-score">
            <div className="vox-score-big">
              <b>{voicesIntro.score}</b>
              <span className="vox-stars" aria-label="Note de 4,9 sur 5">
                ★★★★★
              </span>
              <small>{voicesIntro.scoreLabel}</small>
            </div>
            <ul className="vox-bars" aria-label="Répartition des notes">
              {voicesIntro.bars.map((bar) => (
                <li key={bar.label}>
                  <span>{bar.label}</span>
                  <i style={{ ["--w" as string]: bar.width }} />
                  <b>{bar.value}</b>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <div className="vox-layout">
          <article
            ref={playerRef}
            className={["vox-player", idle ? "is-idle" : "", playing ? "is-playing" : "", switching ? "is-switching" : ""]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="vox-top">
              <span className="vox-avatar" style={{ background: note.color, color: note.ink }}>
                {note.initials}
              </span>
              <div className="vox-who">
                <strong>{note.name}</strong>
                <small>{note.role}</small>
              </div>
              <span className="vox-verified">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                {voicesIntro.verified}
              </span>
            </div>

            <div className="vox-meta">
              <span className="vox-stars" aria-label={`${note.rating} sur 5`}>
                {"★".repeat(note.rating)}
                <span className="is-off">{"★".repeat(5 - note.rating)}</span>
              </span>
              <span className="vox-chip">{note.project}</span>
              <span className="vox-date">{note.date}</span>
            </div>

            <blockquote>
              {words.map((item, wordIndex) => {
                const lit = progress >= item.end;
                const current = !lit && progress >= item.start && progress > 0;
                return (
                  <span key={`${note.id}-${item.word}-${wordIndex}`} className={lit ? "is-lit" : current ? "is-now" : undefined}>
                    {item.word}
                    {wordIndex < words.length - 1 ? " " : ""}
                  </span>
                );
              })}
            </blockquote>

            <div
              className="vox-wave"
              role="slider"
              tabIndex={0}
              aria-label="Position de lecture"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              aria-valuetext={`${formatTime(time)} sur ${formatTime(note.duration)}`}
              style={{ ["--p" as string]: `${progress * 100}%` }}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                scrub(event);
              }}
              onPointerMove={(event) => {
                if (event.currentTarget.hasPointerCapture(event.pointerId)) scrub(event);
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  seek(progress + 0.05);
                }
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  seek(progress - 0.05);
                }
                if (event.key === "Home") seek(0);
                if (event.key === "End") seek(1);
                if (event.key === " " || event.key === "Enter") {
                  event.preventDefault();
                  togglePlay();
                }
              }}
            >
              <div className="vox-wave-bars">
                {heights.map((height, barIndex) => (
                  <i
                    key={`${note.id}-${barIndex}`}
                    className={barIndex < playedBars ? "is-played" : playing && barIndex < playedBars + 4 ? "is-near" : undefined}
                    style={{ ["--h" as string]: `${height.toFixed(2)}%` }}
                  />
                ))}
              </div>
              <span className="vox-wave-head" aria-hidden="true" />
            </div>

            <div className="vox-controls">
              <p className="vox-time">
                <b>{formatTime(time)}</b>
                <span> / </span>
                <span>{formatTime(note.duration)}</span>
              </p>
              <div className="vox-btns">
                <button type="button" className="vox-btn" aria-label={t("Message précédent", "Previous message")} onClick={() => openNote((index + voiceNotes.length - 1) % voiceNotes.length, playing)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 6 5 12l6 6V6z" />
                    <path d="M19 6l-6 6 6 6V6z" />
                  </svg>
                </button>
                <button type="button" className="vox-play" aria-label={playing ? t("Mettre en pause", "Pause") : t("Lire le message", "Play message")} onClick={togglePlay}>
                  <svg className="is-play" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l12-7z" />
                  </svg>
                  <svg className="is-pause" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                  </svg>
                </button>
                <button type="button" className="vox-btn" aria-label={t("Message suivant", "Next message")} onClick={() => openNote((index + 1) % voiceNotes.length, playing)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 6 6 6-6 6V6z" />
                    <path d="m13 6 6 6-6 6V6z" />
                  </svg>
                </button>
              </div>
              <button
                type="button"
                className="vox-speed"
                aria-label={`Vitesse de lecture ${speed}×`}
                onClick={() => {
                  const next = (speedRef.current + 1) % SPEEDS.length;
                  speedRef.current = next;
                  setSpeedIndex(next);
                  if (playingRef.current) startSpeech(indexRef.current, durationRef.current ? timeRef.current / durationRef.current : 0);
                }}
              >
                {speed === 1.5 ? "1,5×" : `${speed}×`}
              </button>
            </div>
            <p className="vox-note">{voicesIntro.note}</p>
          </article>

          <aside className="vox-inbox">
            <div className="vox-inbox-head">
              <span>
                <i aria-hidden="true" />
                {voicesIntro.inbox}
              </span>
              <b className={unread === 0 ? "is-zero" : undefined}>{unread === 0 ? "Tout écouté" : `${unread} nouveaux`}</b>
            </div>
            <ul>
              {voiceNotes.map((item, itemIndex) => {
                const active = itemIndex === index;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={!heard.includes(item.id) ? "vox-vm is-new" : "vox-vm"}
                      aria-pressed={active}
                      style={{ ["--vp" as string]: active ? `${progress * 100}%` : "0%" }}
                      onClick={() => {
                        if (active) togglePlay();
                        else openNote(itemIndex, true);
                      }}
                    >
                      <span className="vox-vm-avatar" style={{ background: item.color, color: item.ink }}>
                        {item.initials}
                      </span>
                      <span className="vox-vm-text">
                        <b>{item.name}</b>
                        <small>{item.role.split("·").pop()?.trim()}</small>
                      </span>
                      <span className="vox-vm-side">
                        <span className="vox-eq" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        {formatTime(item.duration)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <a className="vox-more" href={voicesIntro.moreHref}>
              {voicesIntro.more}
              <span aria-hidden="true">→</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
