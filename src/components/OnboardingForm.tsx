"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import {
  MAX_ANSWER,
  numbered,
  onboardingUi as ui,
  type Answers,
  type Questionnaire,
} from "@/lib/onboarding";
import ChatButton from "./Chat";
import { Label } from "./ui";

/** Text boxes grow with the answer (field-sizing) where supported, and can be dragged taller elsewhere. */
const INPUT =
  "mt-3 block w-full rounded-xl border border-ink/40 bg-white px-4 py-3 text-base leading-7 text-ink placeholder:text-ink/55";
const TEXTAREA = `${INPUT} min-h-28 resize-y [field-sizing:content]`;
const HEADING = "text-3xl font-semibold tracking-[-0.04em] md:text-4xl";
const SECTION = "scroll-mt-40 border-t border-ink/15 py-14 md:py-16";

/**
 * A client's onboarding questionnaire (content in src/lib/onboarding.ts). Answers are saved in this
 * browser as they are typed, and POSTed to /api/onboarding, which emails them as a Word document.
 */
export default function OnboardingForm({
  questionnaire: q,
}: {
  questionnaire: Questionnaire;
}) {
  const storageKey = `nashwave-onboarding-${q.slug}`;
  const [answers, setAnswers] = useState<Answers>({});
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error" | "empty"
  >("idle");
  const thanks = useRef<HTMLDivElement>(null);
  const [sentBefore, setSentBefore] = useState(false);

  // Storage can be blocked (private browsing): the form then works without saving.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
      if (saved && typeof saved === "object") setAnswers(saved);
    } catch {}
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(answers));
    } catch {}
  }, [answers, loaded, storageKey]);

  // The form gets shorter once sent, which would leave the thank-you message off screen.
  useEffect(() => {
    if (status === "sent") thanks.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const set = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    if (status !== "sending") setStatus("idle");
  };

  const questions = numbered(q);
  const numbers = new Map(questions.map((x) => [x.id, x.number]));
  const has = (id: string) => Boolean(answers[id]?.trim());
  const done = questions.filter((x) => has(x.id)).length;
  const missing = questions.filter((x) => x.priority && !has(x.id));

  const goTo = (id: string) => {
    const field = document.getElementById(id);
    field?.focus({ preventScroll: true });
    field?.parentElement?.scrollIntoView({ block: "start" });
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const website = new FormData(event.currentTarget).get("website");
    if (!done && !q.understood.statements.some((s) => has(s.id))) {
      setStatus("empty");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ client: q.slug, answers, website }),
      });
      if (!res.ok) throw new Error(`Sending failed: ${res.status}`);
      setStatus("sent");
      setSentBefore(true);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} className="onboarding-form">
      {/* Locked until this script has loaded, or early taps and typing would be lost. */}
      <fieldset disabled={!loaded} className="contents">
        <p hidden>
          <label>
            {ui.honeypot}{" "}
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        <div className="mx-auto max-w-[820px] px-5 pb-12 pt-32 md:pt-40">
          <Label>{ui.label}</Label>
          <h1 className="service-statement">{q.greeting}</h1>
          <p className="mt-8 text-lg leading-8 text-ink/75">{q.intro}</p>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-base leading-7 text-ink/75">
            {q.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
            <li>{ui.saved}</li>
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-base text-ink/75">
            <span>{ui.voiceNote}</span>
            <ChatButton variant="solid" />
          </div>
        </div>

        {/* Sticks just under the site's fixed 76px header. */}
        <div className="sticky top-[76px] z-20 border-y border-ink/15 bg-sand">
          <div className="mx-auto max-w-[820px] px-5 py-3">
            <div className="flex flex-wrap justify-between gap-x-4 text-sm font-semibold">
              <span>{ui.progress(done, questions.length)}</span>
              <span className="text-plum">
                {ui.priorityProgress(missing.length)}
              </span>
            </div>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-coral transition-[width] motion-reduce:transition-none"
                style={{ width: `${(done / questions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[820px] px-5">
          <section className="py-14 md:py-16">
            <h2 className={HEADING}>{q.understood.title}</h2>
            <p className="mt-4 text-base leading-7 text-ink/75">
              {q.understood.note}
            </p>
            <div className="mt-6">
              {q.understood.statements.map((s) => (
                <fieldset
                  key={s.id}
                  className="border-t border-ink/10 py-6 first:border-t-0"
                >
                  <legend className="contents">
                    <span className="block text-sm font-bold text-plum">
                      {s.topic}
                    </span>
                    <span className="mt-1 block text-lg leading-7">
                      {s.text}
                    </span>
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {(["yes", "change"] as const).map((value) => (
                      <label
                        key={value}
                        className="flex min-h-11 cursor-pointer items-center gap-3 rounded-full border border-ink/40 bg-white px-5 text-base has-checked:border-plum has-checked:bg-plum has-checked:text-white"
                      >
                        <input
                          type="radio"
                          name={s.id}
                          value={value}
                          checked={answers[s.id] === value}
                          onChange={() => set(s.id, value)}
                          className="accent-coral"
                        />
                        {value === "yes" ? ui.yes : ui.change}
                      </label>
                    ))}
                  </div>
                  {answers[s.id] === "change" && (
                    <label className="mt-5 block font-semibold">
                      {ui.changeLabel}
                      <textarea
                        className={`${TEXTAREA} font-normal`}
                        rows={2}
                        maxLength={MAX_ANSWER}
                        value={answers[`${s.id}-note`] ?? ""}
                        onChange={(e) => set(`${s.id}-note`, e.target.value)}
                      />
                    </label>
                  )}
                </fieldset>
              ))}
            </div>
          </section>

          {q.sections.map((section, i) => (
            <section key={section.title} className={SECTION}>
              <h2 className={HEADING}>{section.title}</h2>
              {(section.note || i === 0) && (
                <p className="mt-4 text-base leading-7 text-ink/75">
                  {section.note ?? ui.priorityLegend}
                </p>
              )}
              <div className="mt-10 space-y-10">
                {section.questions.map((x) => (
                  <div key={x.id} className="scroll-mt-40">
                    <label
                      htmlFor={x.id}
                      className="block text-lg font-semibold leading-7"
                    >
                      {numbers.get(x.id)}. {x.text}
                      {x.priority && (
                        <span className="ml-2 inline-block whitespace-nowrap rounded-md bg-coral px-2 text-sm font-bold leading-6 text-ink">
                          {ui.priorityTag}
                        </span>
                      )}
                    </label>
                    <textarea
                      id={x.id}
                      className={`${TEXTAREA} scroll-mt-40`}
                      rows={3}
                      maxLength={MAX_ANSWER}
                      placeholder={ui.answerPlaceholder}
                      value={answers[x.id] ?? ""}
                      onChange={(e) => set(x.id, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section className={SECTION}>
            <h2 className={HEADING}>{q.checklist.title}</h2>
            <p className="mt-4 text-base leading-7 text-ink/75">
              {q.checklist.note}
            </p>
            <div className="mt-6">
              {q.checklist.items.map((item) => (
                <label
                  key={item.id}
                  className="flex min-h-12 cursor-pointer items-start gap-4 py-3 text-base leading-7"
                >
                  <input
                    type="checkbox"
                    checked={has(item.id)}
                    onChange={(e) =>
                      set(item.id, e.target.checked ? "yes" : "")
                    }
                    className="mt-1 h-5 w-5 shrink-0 accent-plum"
                  />
                  {item.text}
                </label>
              ))}
            </div>
            <label className="mt-6 block font-semibold">
              {ui.filesLink}
              <input
                type="text"
                inputMode="url"
                className={`${INPUT} font-normal`}
                maxLength={MAX_ANSWER}
                value={answers["files-link"] ?? ""}
                onChange={(e) => set("files-link", e.target.value)}
              />
            </label>
          </section>

          <section className={`${SECTION} pb-28`}>
            <h2 className={HEADING}>{ui.sendTitle}</h2>
            <p className="mt-4 text-base leading-7 text-ink/75">
              {ui.sendNote}
            </p>
            <label className="mt-8 block font-semibold">
              {ui.yourName}
              <input
                className={`${INPUT} font-normal`}
                autoComplete="name"
                maxLength={200}
                value={answers["name-of-person"] ?? ""}
                onChange={(e) => set("name-of-person", e.target.value)}
              />
            </label>
            {missing.length > 0 && status !== "sent" && (
              <p className="mt-6 text-base leading-7">
                {ui.priorityWarning(missing.length)}{" "}
                <button
                  type="button"
                  className="min-h-11 font-semibold text-plum underline underline-offset-4"
                  onClick={() => goTo(missing[0].id)}
                >
                  {ui.jump}
                </button>
              </p>
            )}
            {status !== "sent" && (
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-accent mt-6"
              >
                {status === "sending"
                  ? ui.sending
                  : sentBefore
                    ? ui.resend
                    : ui.send}
              </button>
            )}
            <div aria-live="polite">
              {status === "sent" && (
                <div
                  ref={thanks}
                  className="mt-8 rounded-2xl bg-plum p-8 text-white"
                >
                  <p className="text-2xl font-semibold">{ui.sentTitle}</p>
                  <p className="mt-3 text-base leading-7 text-white/85">
                    {ui.sentCopy}
                  </p>
                </div>
              )}
              {status === "empty" && (
                <p className="mt-5 font-semibold text-plum">{ui.empty}</p>
              )}
              {status === "error" && (
                <p className="mt-5 font-semibold leading-7 text-plum">
                  {ui.error}{" "}
                  <a className="underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                  .
                </p>
              )}
            </div>
          </section>
        </div>
      </fieldset>
    </form>
  );
}
