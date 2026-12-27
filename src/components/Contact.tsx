"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import {
  addressLabel,
  chat,
  contactSection as copy,
  fullAddress,
  getService,
  mapsLink,
  site,
} from "@/lib/content";
import { track } from "@/lib/analytics";
import DirectContacts from "./DirectContacts";
import { Label, PAGE_TOP, SocialLinks, Title } from "./ui";
import Reveal from "./Reveal";
import StarterPlans from "./StarterPlans";
import ChatButton from "./Chat";

/**
 * Enquiry form: name, phone number and business details, nothing else. Submissions are POSTed to
 * /api/contact (src/app/api/contact/route.ts), which emails them via Resend.
 * Keep the field names (name, phone, business, service, bot-field) in sync with that route.
 *
 * `serviceSlugs` (from /contact?service=<slug>, used by the service pages) is not shown: it is sent
 * along in a hidden `service` field so the email says which page the enquiry came from.
 */
export default function Contact({
  asPage = false,
  serviceSlugs = [],
  plans = false,
}: {
  asPage?: boolean;
  serviceSlugs?: string[];
  /** Homepage: show the starter plans at the top of this section, above the form. */
  plans?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const fromServices = serviceSlugs
    .map((slug) => getService(slug)?.title)
    .filter(Boolean)
    .join(", ");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    try {
      const data = new FormData(event.currentTarget);
      const res = await fetch("/api/contact", { method: "POST", body: data });
      if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
      setStatus("sent");
      track("generate_lead", {
        form: "contact",
        services: fromServices,
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id={plans ? "plans" : "contact"}
      className={`scroll-mt-20 bg-ink px-5 py-16 md:py-20 text-white md:px-10 lg:px-16 lg:py-36 ${asPage ? PAGE_TOP : ""}`}
    >
      {plans && (
        <div className="mb-20 border-b border-white/10 pb-20 lg:mb-28 lg:pb-28">
          {/* "Enquire now" on each plan jumps to the form just below. */}
          <StarterPlans embedded ctaHref="#contact" />
        </div>
      )}
      <div
        id={plans ? "contact" : undefined}
        className="mx-auto max-w-[1400px] scroll-mt-24"
      >
        <Reveal>
          <Label light>{copy.label}</Label>
        </Reveal>
        <div className="grid gap-16 lg:grid-cols-[1.3fr_.7fr]">
          <div>
            <Title asPage={asPage}>
              <Reveal as="span" variant="line">
                {copy.titleLine1}
              </Reveal>
              <Reveal as="span" variant="line" delay={110}>
                {copy.titleLine2}
              </Reveal>
            </Title>
            <Reveal
              as="p"
              delay={220}
              className="mt-8 max-w-xl text-base leading-7 text-white/60"
            >
              {copy.intro}
            </Reveal>
            {status === "sent" ? (
              <div
                role="status"
                className="mt-14 border border-coral/40 bg-coral/10 p-8"
              >
                <span className="text-[12px] font-bold uppercase tracking-[.2em] text-coral-soft">
                  {copy.sentTag}
                </span>
                <p className="mt-4 text-2xl font-semibold">{copy.sentTitle}</p>
                <p className="mt-2 text-sm text-white/55">{copy.sentCopy}</p>
              </div>
            ) : (
              <Reveal delay={300}>
                <form
                  name="contact"
                  onSubmit={submit}
                  className="mt-14 grid gap-x-5 gap-y-8 md:grid-cols-2"
                >
                  <p hidden>
                    <label>
                      {copy.honeypot} <input name="bot-field" />
                    </label>
                  </p>
                  <label className="field">
                    <span>{copy.fields.name}</span>
                    <input name="name" required autoComplete="name" />
                  </label>
                  <label className="field">
                    <span>{copy.fields.phone}</span>
                    <input
                      name="phone"
                      required
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      minLength={7}
                      maxLength={20}
                    />
                  </label>
                  <label className="field md:col-span-2">
                    <span>{copy.fields.business}</span>
                    <textarea
                      name="business"
                      required
                      rows={4}
                      placeholder={copy.fields.businessHint}
                    />
                  </label>
                  {fromServices && (
                    <input type="hidden" name="service" value={fromServices} />
                  )}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-2">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-accent"
                    >
                      {status === "sending" ? copy.sending : copy.submit}
                    </button>
                    <span className="flex flex-wrap items-center gap-3 text-sm text-white/55">
                      {chat.note}
                      <ChatButton topic={fromServices || undefined} />
                    </span>
                  </div>
                  {status === "error" && (
                    <p
                      role="alert"
                      className="text-sm text-coral-soft md:col-span-2"
                    >
                      {copy.error} {site.email}.
                    </p>
                  )}
                </form>
              </Reveal>
            )}
          </div>
          <Reveal delay={200}>
            <aside className="h-full border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-12">
              <span className="text-[12px] font-bold uppercase tracking-[.2em] text-white/40">
                {copy.asideTitle}
              </span>
              <a
                href={`mailto:${site.email}`}
                className="tap-link mt-9 text-2xl font-semibold text-coral-soft"
              >
                {site.email}
              </a>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block max-w-xs text-sm leading-6 text-white/60 hover:text-coral-soft"
              >
                <span className="block text-[12px] font-bold uppercase tracking-[.2em] text-white/40">
                  {addressLabel}
                </span>
                {fullAddress}
              </a>
              <DirectContacts />
              <SocialLinks className="mt-12 flex gap-6 text-[12px] font-bold uppercase tracking-[.17em] text-white/60" />
              <div className="mt-20 rounded-[2rem] bg-plum p-8">
                <Image
                  src="/assets/nashwave-wave-white.svg"
                  unoptimized
                  alt=""
                  width={298}
                  height={142}
                  className="mb-20 h-auto w-28 opacity-70"
                />
                <p className="text-xl font-semibold">{copy.cardLine}</p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
