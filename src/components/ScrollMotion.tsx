"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP + ScrollTrigger scroll-linked motion for every page (mounted once in the layout):
 *  - [data-parallax="0.2"] background layers move slower than the page
 *  - section headings (.display-title, .product-category-title) slide up slightly as they enter
 *  - process cards drift in at slightly different speeds (via --drift, so their tilt/hover stay)
 *  - [data-band="left" | "right"] text bands move sideways in opposite directions
 * Only transform/opacity-style properties are animated. With reduced motion nothing is created.
 * Everything is reverted on route change/unmount; ScrollTrigger re-measures on resize and after
 * images load, and the initial #hash is re-applied once pinned sections have been measured.
 */
export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    // Start only after the page has loaded and React has finished hydrating every section
    // (e.g. the Suspense-wrapped contact form): GSAP writes inline styles, and touching a
    // not-yet-hydrated element would cause a hydration mismatch.
    let raf = 0;
    let started = false;
    const start = () => {
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          started = true;
          setup();
        });
      });
    };
    const setup = () =>
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        for (const el of document.querySelectorAll<HTMLElement>(
          "[data-parallax]",
        )) {
          const parent = el.parentElement;
          if (!parent) continue;
          const factor = Number(el.dataset.parallax || 0.15);
          const range = () =>
            (parent.offsetHeight + window.innerHeight) * 0.5 * factor;
          gsap.fromTo(
            el,
            { y: () => -range() },
            {
              y: () => range(),
              ease: "none",
              scrollTrigger: {
                trigger: parent,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        for (const el of document.querySelectorAll<HTMLElement>(
          "main .display-title, main .product-category-title",
        )) {
          if (el.closest("[data-mode='pin']")) continue;
          gsap.fromTo(
            el,
            { y: 36 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "top 60%",
                scrub: 0.5,
              },
            },
          );
        }

        const drift = [36, 84, 52, 104, 64];
        document
          .querySelectorAll<HTMLElement>(".process-board .process-card")
          .forEach((card, i) => {
            gsap.fromTo(
              card,
              { "--drift": `${drift[i % drift.length]}px` },
              {
                "--drift": "0px",
                ease: "none",
                scrollTrigger: {
                  trigger: card.closest(".process-board"),
                  start: "top bottom",
                  end: "center center",
                  scrub: 0.6,
                },
              },
            );
          });

        for (const el of document.querySelectorAll<HTMLElement>(
          "[data-band]",
        )) {
          const dir = el.dataset.band === "right" ? 1 : -1;
          gsap.fromTo(
            el,
            { xPercent: dir === 1 ? -22 : 0 },
            {
              xPercent: dir === 1 ? 0 : -22,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.4,
              },
            },
          );
        }
      });
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    // Re-measure after images/fonts change the layout, then honour the URL's #anchor
    // (the pinned section adds height after the browser's first jump).
    let timer = 0;
    const refresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    const imgs = [...document.images].filter((img) => !img.complete);
    imgs.forEach((img) =>
      img.addEventListener("load", refresh, { once: true }),
    );
    window.addEventListener("load", refresh);
    // Initial #anchor: the browser jumps before pinned sections add their height, so jump again
    // (instantly) once everything has loaded and ScrollTrigger has re-measured.
    const hash =
      window.location.hash.length > 1
        ? decodeURIComponent(window.location.hash.slice(1))
        : "";
    const toHash = () => {
      const target = hash && document.getElementById(hash);
      if (!target) return;
      ScrollTrigger.refresh();
      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        parseFloat(getComputedStyle(target).scrollMarginTop || "0");
      window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
    };
    const onLoad = () => window.setTimeout(toHash, 300);
    if (hash) {
      if (document.readyState === "complete") onLoad();
      else window.addEventListener("load", onLoad, { once: true });
    }
    refresh();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
      imgs.forEach((img) => img.removeEventListener("load", refresh));
      window.removeEventListener("load", refresh);
      window.removeEventListener("load", onLoad);
      if (started) mm.revert();
      else mm.kill();
    };
  }, [pathname]);

  return null;
}
