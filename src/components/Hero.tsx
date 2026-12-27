"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { heroSection, heroSound } from "@/lib/content";

export default function Hero() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  // The wave sound (off until the visitor turns it on) fades with the hero: full while it is on
  // screen, silent once it has scrolled away, and back again when you return.
  useEffect(() => {
    if (!soundOn) return;
    const audio = audioRef.current;
    const section = sectionRef.current;
    if (!audio || !section) return;
    let frame = 0;
    const level = () => {
      const r = section.getBoundingClientRect();
      const visible = Math.min(Math.max(r.bottom / r.height, 0), 1);
      audio.volume = 0.6 * visible;
      if (visible === 0) audio.pause();
      else if (audio.paused) audio.play().catch(() => {});
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(level);
    };
    level();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      audio.pause();
    };
  }, [soundOn]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero-logo-stage relative flex min-h-[78svh] cursor-none items-center overflow-hidden px-5 pb-16 pt-32 text-white md:px-10 lg:px-16"
      onPointerEnter={() => setCursorVisible(true)}
      onPointerLeave={() => setCursorVisible(false)}
      onPointerMove={(event) => {
        const cursor = cursorRef.current;
        if (!cursor) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        cursor.style.left = `${event.clientX - bounds.left}px`;
        cursor.style.top = `${event.clientY - bounds.top}px`;
      }}
    >
      <div data-parallax="0.25" className="parallax-layer">
        <Image
          src="/assets/nashwave-ocean.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(3,17,27,.96)_8%,rgba(5,42,52,.72)_56%,rgba(32,0,42,.6))]" />
      <div className="digital-grid absolute inset-0 opacity-25" />
      <p className="absolute left-5 right-5 top-28 text-[12px] font-bold uppercase leading-6 tracking-[0.24em] text-white/55 md:left-10 md:right-10 lg:left-16">
        {/* Each item keeps its words together, so phones wrap between items, never mid-phrase. */}
        {heroSection.eyebrow.split(" · ").map((item, i) => (
          <span key={item}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            <span className="whitespace-nowrap">{item}</span>
          </span>
        ))}
      </p>
      {heroSound.src && (
        <>
          <audio ref={audioRef} src={heroSound.src} loop preload="none" />
          <button
            type="button"
            className={`hero-sound ${soundOn ? "is-on" : ""}`}
            aria-pressed={soundOn}
            onClick={() => setSoundOn((on) => !on)}
            onPointerEnter={() => setCursorVisible(false)}
            onPointerLeave={() => setCursorVisible(true)}
          >
            <span className="hero-sound-bars" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            {soundOn ? heroSound.off : heroSound.on}
          </button>
        </>
      )}
      <div
        ref={cursorRef}
        className={`hero-cursor ${cursorVisible ? "is-visible" : ""}`}
        aria-hidden="true"
      >
        <div>
          {heroSection.cursorWords.map((word, i) => (
            <span key={i}>{word}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
