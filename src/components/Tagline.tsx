import { taglineSection as copy } from "@/lib/content";
import Reveal from "./Reveal";

/**
 * Homepage band under the hero: "Turn the Tide. Move the Business." with a one-line intro and the
 * two buttons. Kept compact (headline left, text and buttons right on wide screens) so the brand
 * video right after it is reached quickly.
 */
export default function Tagline() {
  return (
    <section className="relative overflow-hidden bg-deep px-5 py-16 text-white md:px-10 md:py-20 lg:px-16">
      <div className="digital-grid absolute inset-0 opacity-15" />
      <div className="tagline-band relative mx-auto max-w-[1400px]">
        <h1 className="tagline-title">
          <Reveal as="span" variant="line" className="block">
            {copy.line1}
          </Reveal>
          <Reveal
            as="span"
            variant="line"
            delay={110}
            className="block text-coral-soft"
          >
            {copy.line2}
            <span className="ripple-dot">.</span>
          </Reveal>
        </h1>
        <Reveal delay={220}>
          <p className="text-base leading-7 text-white/70 md:text-lg md:leading-8">
            {copy.intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="btn-accent">
              {copy.primaryCta}
            </a>
            <a href="#services" className="btn-outline">
              {copy.secondaryCta}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
