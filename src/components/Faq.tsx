import { faqSection } from "@/lib/content";
import JsonLd from "./JsonLd";
import Reveal from "./Reveal";
import { Label } from "./ui";

/**
 * Questions and answers (open/close with no JavaScript), also given to Google as FAQPage
 * structured data. Homepage: `faqSection`; service pages pass their own `items`.
 */
export default function Faq({
  items = faqSection.items,
  title = faqSection.title,
  className = "bg-sand",
}: {
  items?: { q: string; a: string }[];
  title?: readonly string[];
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <section
      id="faq"
      className={`scroll-mt-20 px-5 py-16 md:px-10 md:py-20 lg:px-16 lg:py-28 ${className}`}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div>
          <Reveal>
            <Label>{faqSection.label}</Label>
          </Reveal>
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
        </div>
        <div className="border-t border-plum/15">
          {items.map(({ q, a }) => (
            <details key={q} className="faq-item group">
              <summary>
                <h3>{q}</h3>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
