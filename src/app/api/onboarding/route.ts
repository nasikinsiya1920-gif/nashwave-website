import { env } from "cloudflare:workers";
import {
  answerKeys,
  getQuestionnaire,
  MAX_ANSWER,
  numbered,
  type Answers,
} from "@/lib/onboarding";
import { buildOnboardingDoc } from "@/lib/onboardingDoc";

/**
 * Onboarding questionnaire endpoint: turns a client's answers into a Word document and emails it via
 * Resend. Uses the contact form's settings (RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL).
 * Set ONBOARDING_TO_EMAIL to send questionnaires to different addresses (comma-separated).
 *
 * Body (JSON): { client: slug, answers: { [id]: string }, website: honeypot }.
 */

const MAX_BODY = 400_000;

const json = (body: Record<string, unknown>, status: number) =>
  Response.json(body, { status });

export async function POST(request: Request) {
  let body: { client?: unknown; answers?: unknown; website?: unknown } | null;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return json({ error: "Too long." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Invalid data." }, 400);
  }
  if (!body || typeof body !== "object")
    return json({ error: "Invalid data." }, 400);

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots learn nothing.
  if (body.website) return json({ ok: true }, 200);

  const q = getQuestionnaire(String(body.client ?? ""));
  if (!q) return json({ error: "Unknown questionnaire." }, 404);

  const sent = (body.answers ?? {}) as Record<string, unknown>;
  const answers: Answers = {};
  for (const key of answerKeys(q)) {
    const value = sent[key];
    if (typeof value !== "string" || !value.trim()) continue;
    if (value.length > MAX_ANSWER)
      return json({ error: `Answer too long: ${key}.` }, 400);
    // Control characters (other than tab and line breaks) would make the Word file unreadable.
    answers[key] = value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "").trim();
  }

  const questions = numbered(q);
  const answered = questions.filter((x) => answers[x.id]);
  const confirmed = q.understood.statements.filter((s) => answers[s.id]);
  if (!answered.length && !confirmed.length)
    return json({ error: "No answers." }, 400);

  const apiKey = env.RESEND_API_KEY;
  const to = env.ONBOARDING_TO_EMAIL || env.CONTACT_TO_EMAIL;
  const from = env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error(
      "Onboarding form is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.",
    );
    return json({ error: "The form is not configured." }, 500);
  }

  const received = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  const missing = questions.filter((x) => x.priority && !answers[x.id]);
  const text = [
    `${answers["name-of-person"] || q.person} has sent the ${q.client} onboarding questionnaire.`,
    `${answered.length} of ${questions.length} questions answered. The full answers are in the attached Word document.`,
    missing.length
      ? `Priority questions still blank:\n${missing.map((x) => `${x.number}. ${x.text}`).join("\n")}`
      : "All priority questions are answered.",
    `Received ${received}.`,
  ].join("\n\n");

  let res: Response;
  try {
    const content = await buildOnboardingDoc(q, answers, received);
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        subject: `${q.client}: onboarding answers (${answered.length} of ${questions.length})`,
        text,
        attachments: [
          { filename: `${q.client} onboarding answers.docx`, content },
        ],
      }),
    });
  } catch (err) {
    console.error("Could not create or send the onboarding document:", err);
    return json({ error: "Could not send your answers." }, 502);
  }
  if (!res.ok) {
    console.error(`Resend error ${res.status}: ${await res.text()}`);
    return json({ error: "Could not send your answers." }, 502);
  }
  return json({ ok: true }, 200);
}
