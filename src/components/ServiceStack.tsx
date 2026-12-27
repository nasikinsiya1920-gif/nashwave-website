"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { routes, services, servicesSection, serviceStack } from "@/lib/content";
import Reveal from "./Reveal";
import { Label, LinkArrow, PAGE_TOP, Title } from "./ui";

/**
 * "What we do" as a stack of service cards (homepage and /services). Each card is sticky: as you
 * scroll, the next card slides up over the previous one, which stays behind with just its tab
 * (number + short name) showing. Scrolling back up plays it in reverse. Covered cards shrink a
 * little and fade their content (JS writes --cover / --depth); with reduced motion the cards still
 * stack but nothing scales or fades. On short screens the secondary list ("We are here to" /
 * "It is all about") is dropped so each card fits; on very short screens the cards are a plain list.
 */
export default function ServiceStack({
  asPage = false,
  showAllLink = false,
}: {
  asPage?: boolean;
  showAllLink?: boolean;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      const cards = [...list.children] as HTMLElement[];
      if (reduce.matches) {
        cards.forEach(
          (c) =>
            (c.style.cssText = c.style.cssText.replace(
              /--(cover|depth):[^;]+;?/g,
              "",
            )),
        );
        return;
      }
      const tab =
        parseFloat(getComputedStyle(list).getPropertyValue("--tab")) || 72;
      // cover[j]: how far card j has slid over card j-1 (0 = just below it, 1 = fully stacked).
      const cover = cards.map((card, j) => {
        if (j === 0) return 0;
        const prev = cards[j - 1].getBoundingClientRect();
        const top = card.getBoundingClientRect().top;
        const span = prev.height - tab;
        return span > 0
          ? Math.min(Math.max((prev.top + prev.height - top) / span, 0), 1)
          : 0;
      });
      cards.forEach((card, i) => {
        const depth = cover.slice(i + 1).reduce((a, b) => a + b, 0);
        card.style.setProperty("--cover", (cover[i + 1] ?? 0).toFixed(3));
        card.style.setProperty("--depth", depth.toFixed(3));
      });
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section
      id="services"
      className={`scroll-mt-20 px-5 pt-16 md:px-10 md:pt-20 lg:px-16 lg:pt-36 ${asPage ? PAGE_TOP : ""}`}
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <Label>{servicesSection.label}</Label>
        </Reveal>
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <Title asPage={asPage} className="display-title services-title">
            {(asPage ? servicesSection.pageTitle : servicesSection.title).map((line, i) => (
              <Reveal key={line} as="span" variant="line" delay={i * 110}>
                {line}
              </Reveal>
            ))}
          </Title>
          <Reveal
            as="p"
            delay={260}
            className="max-w-sm text-base leading-7 text-ink/58 lg:pb-2"
          >
            {servicesSection.intro}
          </Reveal>
        </div>

        <ol ref={listRef} className="service-stack">
          {serviceStack.cards.map((card, i) => {
            const service = services.find((s) => s.slug === card.slug);
            const href = routes.service(card.slug);
            // No picture (Website card): its promises become large statements in the picture's place.
            const bigAims = !card.image && card.aims.length > 0;
            return (
              <li
                key={card.slug}
                className={`stack-card stack-card--${card.theme}`}
                style={
                  {
                    "--i": i,
                    "--n": serviceStack.cards.length,
                  } as React.CSSProperties
                }
              >
                <div className="stack-tab">
                  <span className="stack-num">
                    {service?.number ?? String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{card.tab}</h3>
                  <Link
                    href={href}
                    className="stack-explore"
                    aria-label={serviceStack.exploreLabel(
                      service?.title ?? card.tab,
                    )}
                  >
                    <span className="hidden sm:inline">
                      {serviceStack.explore}
                    </span>{" "}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="stack-body">
                  <div className="stack-main">
                    <p className="stack-title">
                      {card.title[0]} <em>{card.title[1]}</em>
                    </p>
                    {card.lead && <p className="stack-lead">{card.lead}</p>}
                    {card.platforms.length > 0 && (
                      <ul className="stack-platforms">
                        {card.platforms.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    )}
                    <p className="stack-subhead">{card.listTitle}</p>
                    <ul className="stack-list">
                      {card.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {card.aims.length > 0 && !bigAims && (
                      <div className="stack-aims-block">
                        {card.aimsTitle && (
                          <p className="stack-subhead">{card.aimsTitle}</p>
                        )}
                        <ul className="stack-aims">
                          {card.aims.map((aim) => (
                            <li key={aim}>{aim}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  {bigAims && (
                    <div className="stack-statements">
                      {card.aimsTitle && (
                        <p className="stack-subhead">{card.aimsTitle}</p>
                      )}
                      <ul>
                        {card.aims.map((aim) => (
                          <li key={aim}>{aim}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {card.image && (
                    <div
                      className={`stack-visual stack-visual--${card.imageFit}`}
                    >
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        width={card.imageSize[0]}
                        height={card.imageSize[1]}
                        sizes="(min-width: 1024px) 560px, 45vw"
                        className="h-full w-full"
                      />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {showAllLink && (
          <div className="pb-16 md:pb-20 lg:pb-28">
            <LinkArrow href={routes.services}>
              {servicesSection.allLink}
            </LinkArrow>
          </div>
        )}
        {!showAllLink && <div className="pb-6" />}
      </div>
    </section>
  );
}
