"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { workSection as copy, type WorkItem } from "@/lib/content";
import Reveal from "./Reveal";
import { Label } from "./ui";

/**
 * Homepage "Our work" carousel: big image (a collage) with small text, one slide per project.
 * A native horizontal scroll-snap row (swipe on touch, keyboard/trackpad scroll), plus prev/next
 * buttons and a counter. Slides without an image show a branded tile with the handle and platforms.
 */
export default function WorkCarousel({
  items = copy.items,
  title = copy.title,
  intro = copy.intro,
  className = "bg-sand",
}: {
  items?: WorkItem[];
  title?: readonly string[];
  intro?: string;
  className?: string;
} = {}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const total = items.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const slide = track.firstElementChild as HTMLElement | null;
      if (!slide) return;
      const step =
        slide.offsetWidth +
        parseFloat(getComputedStyle(track).columnGap || "0");
      setIndex(
        Math.min(total - 1, Math.max(0, Math.round(track.scrollLeft / step))),
      );
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [total]);

  const go = (dir: 1 | -1) => {
    const track = trackRef.current;
    const slide = track?.children[
      Math.min(total - 1, Math.max(0, index + dir))
    ] as HTMLElement | undefined;
    if (!track || !slide) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="work"
      aria-roledescription="carousel"
      aria-label={copy.label}
      className={`scroll-mt-20 overflow-hidden px-5 py-16 md:px-10 md:py-20 lg:px-16 lg:py-28 ${className}`}
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <Label>{copy.label}</Label>
        </Reveal>
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <h2 className="display-title services-title">
            {title.filter(Boolean).map((line, i) => (
              <Reveal key={line} as="span" variant="line" delay={i * 110}>
                {line}
              </Reveal>
            ))}
          </h2>
          <Reveal delay={260} className="grid gap-6 lg:justify-items-end">
            <p className="max-w-sm text-base leading-7 text-ink/60">{intro}</p>
            {total > 1 && (
              <div className="flex items-center gap-3">
                <span className="work-count" aria-hidden="true">
                  {index + 1} / {total}
                </span>
                <button
                  type="button"
                  className="round-control"
                  onClick={() => go(-1)}
                  disabled={index === 0}
                  aria-label={copy.prev}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="round-control"
                  onClick={() => go(1)}
                  disabled={index === total - 1}
                  aria-label={copy.next}
                >
                  →
                </button>
              </div>
            )}
          </Reveal>
        </div>

        <ul
          ref={trackRef}
          className={`work-track ${total === 1 ? "work-track--single" : ""}`}
        >
          {items.map((item, i) => (
            <li
              key={item.title}
              className="work-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={copy.slideLabel(i + 1, total)}
            >
              {(() => {
                const picture = item.image ? (
                  <Image
                    src={item.image}
                    alt={copy.imageAlt(item.title, item.category)}
                    width={1600}
                    height={1000}
                    sizes="(min-width: 1024px) 70vw, (min-width: 768px) 75vw, 88vw"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="work-tile">
                    <span className="work-tile-handle">{item.handle}</span>
                    <span className="work-tile-platforms">
                      {item.platforms.map((p) => (
                        <span key={p}>{p}</span>
                      ))}
                    </span>
                  </span>
                );
                // The picture links to the project too (mouse only; the caption link is the accessible one).
                return item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-visual"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    {picture}
                  </a>
                ) : (
                  <div className="work-visual">{picture}</div>
                );
              })()}
              <div className="work-caption">
                <span className="work-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-link work-link"
                  >
                    {item.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
