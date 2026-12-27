import { starterPlans as copy } from "@/lib/content";
import Reveal from "./Reveal";
import { Label } from "./ui";

/**
 * Homepage starter plans: one card per service with its starting price and what it covers, and an
 * "Enquire now" button to the form (`ctaHref`). Prices marked * depend on the actual scope of work.
 */
export default function StarterPlans({
  ctaHref = "#contact",
}: {
  ctaHref?: string;
}) {
  return (
    <section
      id="plans"
      className="scroll-mt-20 bg-sand px-5 py-16 md:px-10 md:py-20 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <Label>{copy.label}</Label>
        </Reveal>
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <h2 className="display-title">
            {copy.title.map((line, i) => (
              <Reveal
                key={line}
                as="span"
                variant="line"
                delay={i * 110}
                className="block"
              >
                {line}
              </Reveal>
            ))}
          </h2>
          <Reveal
            as="p"
            delay={200}
            className="max-w-sm text-base leading-7 text-ink/60"
          >
            {copy.intro}
          </Reveal>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {copy.plans.map((plan, i) => (
            <Reveal
              as="li"
              key={plan.slug}
              delay={i * 90}
              className="plan-card"
            >
              <span className="plan-tag">{plan.tag}</span>
              <h3 className="plan-name mt-5 text-2xl font-semibold tracking-[-0.03em]">
                {plan.name}
              </h3>
              <p className="mt-6">
                {plan.from && (
                  <span className="block text-sm font-semibold text-ink/55">
                    {copy.fromLabel}
                  </span>
                )}
                <span className="plan-price">{plan.price}</span>
                <span className="plan-star" aria-hidden="true">
                  *
                </span>
              </p>
              <ul className="mt-6 grid gap-2 border-t border-plum/15 pt-6 text-[15px] leading-6 text-ink/70">
                {plan.includes.map((item) => (
                  <li key={item} className="plan-item">
                    {item}
                  </li>
                ))}
              </ul>
              <a href={ctaHref} className="btn-accent mt-auto self-start">
                {copy.cta}
              </a>
            </Reveal>
          ))}
        </ul>
        <Reveal as="p" delay={200} className="mt-8 text-sm text-ink/55">
          {copy.note}
        </Reveal>
      </div>
    </section>
  );
}
