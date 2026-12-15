"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { salon, services } from "@/lib/salon";

type Feedback = { type: "success" | "error"; message: string } | null;

const fieldClass =
  "mt-2 w-full border-b border-ink/20 bg-transparent px-0 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-champagne";

export default function InquirySection() {
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setFeedback(null);
    setIsSending(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      const result = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;

      if (!response.ok) {
        setFeedback({
          type: "error",
          message:
            result?.message ??
            "We couldn’t send your inquiry. Please call us and we’ll be happy to help.",
        });
        return;
      }

      form.reset();
      setFeedback({
        type: "success",
        message: result?.message ?? "Thank you. Our team will be in touch soon.",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "We couldn’t send your inquiry. Please call us and we’ll be happy to help.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      aria-labelledby="inquiry-heading"
      className="bg-white py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto grid max-w-[1600px] gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-6 flex items-center gap-4 text-ink/55">
            <span aria-hidden className="h-px w-10 bg-champagne" />
            Let’s talk
          </p>
          <h2
            id="inquiry-heading"
            className="display text-[clamp(2.8rem,6.6vw,6.4rem)]"
          >
            Tell us what
            <span className="serif-italic block text-[1.08em] leading-[1] text-champagne">
              you have in mind.
            </span>
          </h2>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-ink/65">
            Share a little about the service you’re interested in. Our Bhubaneswar
            team will get back to you.
          </p>
          <a
            href={salon.phone.href}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-champagne"
          >
            Prefer to call? {salon.phone.display}
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>

        <form
          className="grid gap-x-8 gap-y-7 lg:col-span-7 lg:grid-cols-2"
          onSubmit={handleSubmit}
        >
          <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="company-website">Leave this field empty</label>
            <input
              id="company-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink/65">
            Your name
            <input
              className={fieldClass}
              name="name"
              type="text"
              autoComplete="name"
              maxLength={120}
              placeholder="Name"
              required
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink/65">
            Email address
            <input
              className={fieldClass}
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              required
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink/65">
            Phone number
            <input
              className={fieldClass}
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={30}
              placeholder="+91"
              required
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink/65">
            Service
            <select className={fieldClass} name="service" defaultValue="General enquiry">
              <option>General enquiry</option>
              {services.map((service) => (
                <option key={service.slug}>{service.title}</option>
              ))}
              <option>Chakra Urban Spa</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink/65 lg:col-span-2">
            How can we help?
            <textarea
              className={`${fieldClass} min-h-28 resize-y`}
              name="message"
              minLength={10}
              maxLength={2000}
              placeholder="Tell us what you’re looking for"
              required
            />
          </label>

          <div className="flex flex-col items-start gap-4 lg:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p
              aria-live="polite"
              role={feedback?.type === "error" ? "alert" : "status"}
              className={`min-h-6 max-w-md text-sm ${
                feedback?.type === "error"
                  ? "text-red-700"
                  : feedback?.type === "success"
                    ? "text-green-800"
                    : "text-ink/50"
              }`}
            >
              {feedback?.message ?? "Your details are only used to respond to this inquiry."}
            </p>
            <button
              type="submit"
              disabled={isSending}
              className="group inline-flex min-h-12 shrink-0 items-center gap-3 bg-ink px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-champagne hover:text-ink disabled:cursor-wait disabled:opacity-70"
            >
              {isSending ? "Sending" : "Send inquiry"}
              {isSending ? (
                <LoaderCircle aria-hidden className="size-4 animate-spin" />
              ) : (
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}