"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

const labelClass =
  "font-body text-badge font-semibold tracking-badge-caps text-terracotta uppercase";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message, website }),
      });

      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !body.ok) {
        setStatus("error");
        setFeedback(body.error ?? "Something went wrong. Please check your note and try again.");
        return;
      }

      form.reset();
      setStatus("success");
      setFeedback("Message received. We'll get back to you within one business day.");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again in a moment.");
    }
  }

  const isSubmitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      suppressHydrationWarning
      className="flex w-full flex-col gap-4 rounded-[6px] border border-border-hairline bg-canvas/78 p-4 shadow-[0_10px_28px_rgba(53,30,28,0.06)] backdrop-blur-sm sm:p-8"
    >
      {/* Honeypot field to filter automated spam */}
      <div aria-hidden className="hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          disabled={isSubmitting}
          autoComplete="email"
          placeholder="you@company.com"
          suppressHydrationWarning
          className="w-full rounded-[6px] border border-border-subtle bg-canvas px-4 py-3.5 font-body text-body text-espresso placeholder:text-taupe focus-visible:border-espresso focus-visible:outline-none disabled:opacity-60 sm:px-6 sm:py-4"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClass}>
          What&apos;s on your mind?
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={5}
          disabled={isSubmitting}
          placeholder="Tell us briefly what you're thinking about."
          suppressHydrationWarning
          className="h-28 w-full resize-none rounded-[6px] border border-border-subtle bg-canvas px-4 py-3.5 font-body text-body-sm leading-[1.65] text-espresso placeholder:text-taupe focus-visible:border-espresso focus-visible:outline-none disabled:opacity-60 sm:px-5"
        />
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full disabled:pointer-events-none disabled:opacity-60 sm:w-auto sm:self-start">
        {isSubmitting ? "Sending..." : "Send message"}
      </Button>

      {status === "error" && (
        <p role="alert" className="font-body text-body-sm font-medium leading-[1.6] text-coral">
          {feedback}
        </p>
      )}
      {status === "success" && (
        <p role="status" className="font-body text-body-sm font-medium leading-[1.6] text-espresso">
          {feedback}
        </p>
      )}
    </form>
  );
}
