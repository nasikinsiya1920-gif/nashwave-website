"use client";

import { useEffect, useRef, useState } from "react";
import { clevercutSection as copy } from "@/lib/content";
import { track } from "@/lib/analytics";
import { Label } from "./ui";
import Reveal from "./Reveal";

/**
 * Homepage "Our star product": CleverCut, the glass cutting optimiser. Text, features, the user
 * count and the free-trial button on one side; the vertical intro video in a phone-shaped frame on
 * the other. The video loops silently while on screen (not with reduced motion: then "Play video"
 * starts it); the button turns the sound on and off.
 */
export default function CleverCut() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!reduceMotion.matches || video.dataset.started)
          video.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    video.dataset.started = "1";
    if (video.paused) {
      video.muted = false;
      setMuted(false);
      video.play().catch(() => {});
    } else {
      video.muted = !video.muted;
      setMuted(video.muted);
    }
    if (!video.muted) track("video_sound_on", { video: "clevercut" });
  };

  const label = !playing
    ? copy.playVideo
    : muted
      ? copy.playSound
      : copy.soundOff;

  return (
    <section
      id="clevercut"
      aria-label={copy.title.join(" ")}
      className="clevercut relative overflow-hidden px-5 py-16 text-white md:px-10 md:py-20 lg:px-16 lg:py-28"
    >
      <div className="digital-grid absolute inset-0 opacity-10" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
        <div>
          <Reveal>
            <Label light>{copy.label}</Label>
          </Reveal>
          <Reveal
            as="p"
            className="text-[13px] font-bold uppercase tracking-[.2em] text-coral-soft"
          >
            {copy.eyebrow}
          </Reveal>
          <h2 className="display-title mt-4">
            {copy.title.map((line, i) => (
              <Reveal
                key={line}
                as="span"
                variant="line"
                delay={i * 110}
                className={`block ${i === 1 ? "text-coral-soft" : ""}`}
              >
                {line}
              </Reveal>
            ))}
          </h2>
          <Reveal
            as="p"
            delay={200}
            className="mt-8 max-w-xl text-lg leading-8 text-white/75"
          >
            {copy.intro}
          </Reveal>
          <ul className="mt-8 grid max-w-xl gap-3">
            {copy.features.map((f, i) => (
              <Reveal
                as="li"
                key={f}
                delay={240 + i * 60}
                className="clevercut-feature"
              >
                {f}
              </Reveal>
            ))}
          </ul>
          <Reveal
            delay={300}
            className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6"
          >
            <p className="flex items-baseline gap-3">
              <span className="clevercut-stat">{copy.stat}</span>
              <span className="max-w-[12rem] text-sm font-semibold leading-5 text-white/70">
                {copy.statLabel}
              </span>
            </p>
            <span className="grid gap-2">
              <a
                href={copy.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                {copy.cta} <span aria-hidden="true">↗</span>
              </a>
              <span className="text-[13px] text-white/55">{copy.ctaNote}</span>
            </span>
          </Reveal>
        </div>

        <Reveal delay={150} className="clevercut-phone mx-auto">
          <video
            ref={videoRef}
            poster={copy.poster}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            aria-label={copy.videoLabel}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onClick={toggle}
          >
            <source src={copy.video} type="video/mp4" />
          </video>
          <button
            type="button"
            className="clevercut-sound"
            aria-pressed={playing && !muted}
            onClick={toggle}
          >
            {label}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
