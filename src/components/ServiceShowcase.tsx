import Image from "next/image";
import { serviceDetail, servicePages } from "@/lib/content";
import Reveal from "./Reveal";
import { Label } from "./ui";

/**
 * Service page: one end-to-end picture of what the service covers (e.g. a full brand board), with
 * the parts it includes as chips. Desktop: the picture fits the width. Phones: a fixed height that
 * scrolls sideways, so details stay readable.
 */
export default function ServiceShowcase({ slug }: { slug: string }) {
  const showcase = servicePages[slug]?.showcase;
  if (!showcase) return null;
  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
        <Reveal>
          <Label>{serviceDetail.showcaseLabel}</Label>
        </Reveal>
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <h2 className="display-title">
            <Reveal as="span" variant="line">
              {showcase.title}
            </Reveal>
          </h2>
          <Reveal delay={200}>
            <ul className="flex max-w-xl flex-wrap gap-2 lg:justify-end">
              {showcase.parts.map((part) => (
                <li key={part} className="showcase-part">
                  {part}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
      <Reveal className="showcase-strip mx-auto max-w-[1600px] px-5 md:px-10">
        <Image
          src={showcase.image}
          alt={showcase.alt}
          width={showcase.width}
          height={showcase.height}
          sizes="(min-width: 1600px) 1520px, (min-width: 768px) 95vw, 900px"
        />
      </Reveal>
    </section>
  );
}
