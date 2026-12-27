import { chat, starterPlans as copy } from "@/lib/content";
import Reveal from "./Reveal";
import { Label } from "./ui";
import ChatButton from "./Chat";

/**
 * Starter plans: one card per service with its starting price and what it covers, and an
 * "Enquire now" button to the form (`ctaHref`). Prices marked * depend on the actual scope of work.
 * Homepage: all four, `embedded` inside the dark "Let's Talk" section (Contact, above the form).
 * Service pages: pass `slug` to show only that service's package, with the heading on the left and
 * the card on the right.
 */
export default function StarterPlans({
  ctaHref = "#contact",
  slug,
  className = "bg-sand",
  embedded = false,
}: {
  ctaHref?: string;
  slug?: string;
  className?: string;
  /** Render without its own section, light text for the dark Contact section. */
  embedded?: boolean;
}) {
  const plans = slug ? copy.plans.filter((p) => p.slug === slug) : copy.plans;
  if (plans.length === 0) return null;
  const single = Boolean(slug);
  const label = single ? copy.serviceLabel : copy.label;
  const title = single ? copy.serviceTitle : copy.title;
  const intro = single ? copy.serviceIntro : copy.intro;
  const content = (
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <Label light={embedded}>{label}</Label>
      </Reveal>
      <div
        className={
          single
            ? "grid gap-12 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-center lg:gap-20"
            : ""
        }
      >
        <div
          className={
            single
              ? ""
              : "mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12"
          }
        >
          <h2 className="display-title">
            {title.map((line, i) => (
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
            className={`max-w-sm text-base leading-7 ${embedded ? "text-white/60" : "text-ink/60"} ${single ? "mt-8" : ""}`}
          >
            {intro}
          </Reveal>
          {single && (
            <Reveal as="p" delay={260} className="mt-6 text-sm text-ink/55">
              {copy.note}
            </Reveal>
          )}
        </div>
        <ul
          className={
            single ? "grid" : "grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          }
        >
          {plans.map((plan, i) => (
            <Reveal
              as="li"
              key={plan.slug}
              delay={i * 90}
              className="plan-card"
            >
              <span className="plan-tag">{plan.tag}</span>
              <h3
                className={`mt-5 text-2xl font-semibold tracking-[-0.03em] ${single ? "" : "plan-name"}`}
              >
                {plan.name}
              </h3>
              <p className="mt-6">
                {/* Kept (invisible) on fixed prices so all four prices line up on the homepage. */}
                {(plan.from || !single) && (
                  <span
                    className={`block text-sm font-semibold text-ink/55 ${plan.from ? "" : "invisible"}`}
                    aria-hidden={!plan.from}
                  >
                    {copy.fromLabel}
                  </span>
                )}
                <span className="plan-price">{plan.price}</span>
                <span className="plan-star" aria-hidden="true">
                  *
                </span>
                {plan.period && (
                  <span className="plan-period">{plan.period}</span>
                )}
              </p>
              <ul className="mt-6 grid gap-2 border-t border-plum/15 pt-6 text-[15px] leading-6 text-ink/70">
                {plan.includes.map((item) => (
                  <li key={item} className="plan-item">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href={ctaHref} className="btn-accent">
                  {copy.cta}
                </a>
                <ChatButton
                  variant="link"
                  topic={`the ${plan.name} plan`}
                  label={chat.short}
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
      {!single && (
        <Reveal
          as="p"
          delay={200}
          className={`mt-8 text-sm ${embedded ? "text-white/55" : "text-ink/55"}`}
        >
          {copy.note}
        </Reveal>
      )}
    </div>
  );
  if (embedded) return content;
  return (
    <section
      id={single ? "package" : "plans"}
      className={`scroll-mt-20 ${className} px-5 py-16 md:px-10 md:py-20 lg:px-16 lg:py-28`}
    >
      {content}
    </section>
  );
}
