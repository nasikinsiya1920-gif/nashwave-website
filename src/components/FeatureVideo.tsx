"use client";

import { useEffect, useRef, useState } from "react";
import { featureVideo } from "@/lib/content";
import { track } from "@/lib/analytics";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type VideoCopy = {
  webm: string;
  mp4: string;
  poster: string;
  label: string;
  playSound: string;
  soundOff: string;
  playVideo: string;
};

/**
 * Full-width homepage video (the brand video after "Turn the Tide", and the film near the end): loops silently. Desktop/tablet: full width, edge to
 * edge, zooming into place as it scrolls in. Phones: 14:9 (cropped from the sides), gentler zoom.
 * With a mouse, the cursor over the video becomes a pill reading "Play sound" / "Sound off";
 * clicking toggles the sound. Touch and keyboard users get the same control as a corner button.
 * It only plays while on screen. With reduced motion it doesn't autoplay ("Play video" starts it).
 * Hidden until a video file is set (`brandVideo` / `featureVideo` in content.ts).
 * `name` is sent with the video_sound_on analytics event.
 */
export default function FeatureVideo({
  copy = featureVideo,
  name = "brand_film",
  className = "pt-4",
  fullFrame = false,
}: {
  copy?: VideoCopy;
  name?: string;
  className?: string;
  /** Phones: show the whole 16:9 picture instead of the 14:9 crop (for films with on-screen text). */
  fullFrame?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([entry]) => {
        // In view: play (with reduced motion, only once the visitor has started it). Out of view: pause.
        if (!entry.isIntersecting) video.pause();
        else if (!reduceMotion.matches || video.dataset.started)
          video.play().catch(() => {});
      },
      { threshold: 0.25 },
    );
    io.observe(video);

    // Scroll zoom: the frame grows into place as it scrolls in (desktop: up to edge-to-edge
    // with square corners; phones: a gentler zoom). Nothing with reduced motion.
    const mm = gsap.matchMedia();
    mm.add(
      {
        wide: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        narrow:
          "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const frame = frameRef.current;
        if (!frame) return;
        const { wide } = context.conditions as Record<string, boolean>;
        gsap.fromTo(
          frame,
          { scale: wide ? 0.86 : 0.92, borderRadius: wide ? 40 : 28 },
          {
            scale: 1,
            borderRadius: wide ? 0 : 20,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: wide ? "top 12%" : "top 30%",
              scrub: 0.6,
            },
          },
        );
      },
    );
    return () => {
      io.disconnect();
      mm.revert();
    };
  }, []);

  if (!copy.webm && !copy.mp4) return null;

  const label = !playing
    ? copy.playVideo
    : muted
      ? copy.playSound
      : copy.soundOff;

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    video.dataset.started = "1";
    if (video.paused) {
      video.muted = false;
      setMuted(false);
      track("video_sound_on", { video: name });
      video.play().catch(() => {});
      return;
    }
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) track("video_sound_on", { video: name });
  };

  return (
    <section
      aria-label={copy.label}
      className={`overflow-hidden bg-deep px-5 pb-14 md:px-0 md:pb-20 lg:pb-28 ${className}`}
    >
      <div>
        <div
          ref={frameRef}
          className={`feature-video ${fullFrame ? "feature-video--full" : ""} ${hover ? "is-hovering" : ""}`}
          onClick={toggle}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
          onPointerLeave={() => setHover(false)}
          onPointerMove={(e) => {
            const cursor = cursorRef.current;
            if (!cursor) return;
            const box = e.currentTarget.getBoundingClientRect();
            cursor.style.left = `${e.clientX - box.left}px`;
            cursor.style.top = `${e.clientY - box.top}px`;
          }}
        >
          <video
            ref={videoRef}
            poster={copy.poster || undefined}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            {copy.webm && <source src={copy.webm} type="video/webm" />}
            {copy.mp4 && <source src={copy.mp4} type="video/mp4" />}
          </video>
          <span
            ref={cursorRef}
            className="feature-video-cursor"
            aria-hidden="true"
          >
            {label}
          </span>
          <button
            type="button"
            className="feature-video-btn"
            aria-pressed={playing && !muted}
            onClick={(e) => {
              e.stopPropagation();
              toggle();
            }}
          >
            {label}
          </button>
        </div>
      </div>
    </section>
  );
}
