import {
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from "docx";
import { numbered, type Answers, type Questionnaire } from "./onboarding";

/** Word needs hex colours; these are the `plum` and `ink` theme tokens plus a grey for blanks. */
const PLUM = "6F0072";
const INK = "15131A";
const GREY = "77737C";

/** Answers can be in Hindi or Marathi: Word uses the `cs` font for Devanagari. */
const FONT = { ascii: "Calibri", hAnsi: "Calibri", cs: "Nirmala UI" };

const run = (text: string, options: Record<string, unknown> = {}) =>
  new TextRun({ text, font: FONT, size: 22, color: INK, ...options });

/** One paragraph per line, so line breaks typed in the form are kept. */
const answer = (value: string | undefined) =>
  value
    ? value.split(/\r?\n/).map(
        (line, i, all) =>
          new Paragraph({
            spacing: { after: i === all.length - 1 ? 240 : 40 },
            children: [run(line)],
          }),
      )
    : [
        new Paragraph({
          spacing: { after: 240 },
          children: [run("Not answered", { italics: true, color: GREY })],
        }),
      ];

const heading = (text: string) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_1,
    keepNext: true,
    spacing: { before: 400, after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: PLUM, space: 4 } },
    children: [run(text, { bold: true, size: 30, color: PLUM })],
  });

const label = (text: string) =>
  new Paragraph({
    keepNext: true,
    spacing: { after: 60 },
    children: [run(text, { bold: true })],
  });

/** Builds the Word document of a client's answers and returns it as base64 (for an email attachment). */
export async function buildOnboardingDoc(
  q: Questionnaire,
  answers: Answers,
  received: string,
): Promise<string> {
  const numbers = new Map(numbered(q).map((x) => [x.id, x.number]));
  const by = answers["name-of-person"] || q.person;

  const doc = new Document({
    creator: "Nashwave",
    title: `${q.client} onboarding answers`,
    sections: [
      {
        properties: {
          // A4 with 2 cm margins.
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1134, right: 1134, bottom: 1134, left: 1134 },
          },
        },
        children: [
          new Paragraph({
            heading: HeadingLevel.TITLE,
            spacing: { after: 80 },
            children: [run(`${q.client} onboarding answers`, { bold: true, size: 44 })],
          }),
          new Paragraph({
            spacing: { after: 160 },
            children: [run(`From ${by}, received ${received}`, { color: GREY })],
          }),
          heading(q.understood.title),
          ...q.understood.statements.flatMap((s) => {
            const state = answers[s.id];
            const note = answers[`${s.id}-note`];
            const reply =
              state === "yes"
                ? "Yes, correct"
                : state === "change"
                  ? `Needs a change${note ? `: ${note}` : ""}`
                  : undefined;
            return [label(`${s.topic}: ${s.text}`), ...answer(reply)];
          }),
          ...q.sections.flatMap((section) => [
            heading(section.title),
            ...section.questions.flatMap((x) => [
              label(`${numbers.get(x.id)}. ${x.text}${x.priority ? " ★" : ""}`),
              ...answer(answers[x.id]),
            ]),
          ]),
          heading(q.checklist.title),
          ...q.checklist.items.map(
            (item) =>
              new Paragraph({
                spacing: { after: 80 },
                children: [run(`${answers[item.id] ? "☑ Ready" : "☐ Not yet"}: ${item.text}`)],
              }),
          ),
          new Paragraph({ spacing: { before: 160 }, children: [] }),
          label("Link to files"),
          ...answer(answers["files-link"]),
        ],
      },
    ],
  });
  return Packer.toBase64String(doc);
}
