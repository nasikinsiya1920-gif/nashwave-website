import { legal } from "@/lib/content";
import { Label, PAGE_TOP } from "./ui";

/*
 * ⚠️ LEGAL REVIEW REQUIRED ⚠️
 * Template used by /privacy and /terms. The wording in content.ts (privacyPage, termsPage, legal)
 * is a generic draft and must be reviewed by a qualified lawyer before the site goes live.
 * Unfinished bits are hidden: "[TODO: …]" paragraphs (and sections left with none), and an empty
 * effective date or review note.
 */
/** Unfinished copy: an empty string or a "[TODO: …]" note. Hidden on the page. */
const isTodo = (text: string) =>
  !text.trim() || text.trim().startsWith("[TODO");

export default function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <main className="bg-sand text-ink">
      <section
        className={`px-5 pb-16 md:pb-20 md:px-10 lg:px-16 lg:pb-36 ${PAGE_TOP}`}
      >
        <div className="mx-auto max-w-3xl">
          <Label>{legal.label}</Label>
          <h1 className="display-title">{title}</h1>
          {!isTodo(legal.effectiveDate) && (
            <p className="mt-8 text-[12px] font-bold uppercase tracking-[.2em] text-plum/65">
              {legal.effectiveLabel}: {legal.effectiveDate}
            </p>
          )}
          {!isTodo(legal.reviewNote) && (
            <p
              role="note"
              className="mt-6 rounded-2xl border border-dashed border-coral/60 bg-coral/10 px-5 py-4 text-base font-semibold text-ink/75 md:text-sm"
            >
              {legal.reviewNote}
            </p>
          )}
          <div className="legal-prose mt-10">
            <p>{intro}</p>
            {sections
              .map(({ heading, body }) => ({
                heading,
                body: body.filter((p) => !isTodo(p)),
              }))
              .filter(({ body }) => body.length > 0)
              .map(({ heading, body }) => (
                <div key={heading}>
                  <h2>{heading}</h2>
                  {body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
