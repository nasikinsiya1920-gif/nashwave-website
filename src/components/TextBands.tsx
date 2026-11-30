import { services } from "@/lib/content";

/**
 * Two large outlined text bands listing the services. ScrollMotion moves them in opposite
 * directions as the page scrolls (data-band="left" | "right"); with reduced motion they stay put.
 * Decorative (the same words are in the services section), so hidden from screen readers.
 */
export default function TextBands() {
  const line = services.map((s) => s.title).join(" · ") + " · ";
  const text = line.repeat(3);
  return (
    <section aria-hidden="true" className="text-bands">
      <div className="text-band" data-band="left">
        {text}
      </div>
      <div className="text-band text-band--accent" data-band="right">
        {text}
      </div>
    </section>
  );
}
