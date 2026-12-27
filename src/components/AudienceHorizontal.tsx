"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { audienceSection as copy, routes } from "@/lib/content";
import Reveal from "./Reveal";
import { Label } from "./ui";

gsap.registerPlugin(ScrollTrigger);

const HEADER = 76; // fixed header height: the pinned section sits just below it
type Mode = "stack" | "pin" | "swipe";

/**
 * Homepage "Who we work with": the section pins below the header while the 6 cards slide
 * horizontally as you scroll down, with a progress bar and an "01 / 06" counter.
 * - "pin":   GSAP ScrollTrigger (screens at least 560px tall, motion allowed)
 * - "swipe": short screens such as phone landscape: a native horizontal swipe row with snap
 * - "stack": reduced motion (and before JS runs): a normal vertical grid
 */
export default function AudienceHorizontal({
  ctaHref = routes.contact,
}: {
  ctaHref?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [mode, setMode] = useState<Mode>("stack");
  const [active, setActive] = useState(1);
  const total = copy.items.length;
  const last = total - 1;

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        pin: "(prefers-reduced-motion: no-preference) and (min-height: 560px)",
        swipe:
          "(prefers-reduced-motion: no-preference) and (max-height: 559px)",
        stack: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { pin, swipe } = context.conditions as Record<string, boolean>;
        setMode(pin ? "pin" : swipe ? "swipe" : "stack");
        if (!pin) return;
        const section = sectionRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!section || !viewport || !track) return;
        const distance = () =>
          Math.max(track.scrollWidth - viewport.clientWidth, 0);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: `top ${HEADER}px`,
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (barRef.current)
                barRef.current.style.transform = `scaleX(${self.progress})`;
              setActive(
                Math.min(total, Math.round(self.progress * (total - 1)) + 1),
              );
            },
          },
        });
        // The pinned layout differs from the stacked one: re-measure once it has rendered.
        requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => tween.scrollTrigger?.kill();
      },
    );
    return () => mm.revert();
  }, [total]);

  return (
    <section
      ref={sectionRef}
      id="who-we-work-with"
      data-mode={mode}
      className="audience-h scroll-mt-20 bg-sand-deep px-5 py-16 md:px-10 md:py-20 lg:px-16"
    >
      <div className="audience-h-inner mx-auto max-w-[1400px]">
        <Reveal>
          <Label>{copy.label}</Label>
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <h2 className="display-title services-title">
            {copy.title.map((line, i) => (
              <Reveal key={line} as="span" variant="line" delay={i * 110}>
                {line}
              </Reveal>
            ))}
          </h2>
          <Reveal
            as="p"
            delay={260}
            className="audience-h-intro max-w-sm text-base leading-7 text-ink/60 lg:pb-2"
          >
            {copy.intro}
          </Reveal>
        </div>

        <div ref={viewportRef} className="audience-h-viewport">
          <ul ref={trackRef} className="audience-h-track">
            {copy.items.map(({ title, copy: text }, i) => (
              <li key={title} className="audience-h-item">
                <article
                  className={`audience-card h-full w-full ${i === last ? "is-highlight" : ""}`}
                >
                  <span aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {i === last && (
                    <Link
                      href={ctaHref}
                      className="btn-attention mt-auto self-start"
                    >
                      <span>{copy.cta}</span>
                    </Link>
                  )}
                </article>
              </li>
            ))}
          </ul>
        </div>

        {mode === "pin" && (
          <div className="audience-h-progress">
            <span className="audience-h-bar" aria-hidden="true">
              <span ref={barRef} />
            </span>
            <span className="audience-h-count" aria-live="polite">
              <span aria-hidden="true">
                {String(active).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <span className="sr-only">
                {copy.progressLabel(active, total)}
              </span>
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
