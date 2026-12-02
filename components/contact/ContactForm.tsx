"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const SUBJECTS = [
  "Booking question",
  "Listing my property",
  "Press enquiry",
  "Report a problem",
  "Something else",
] as const;

const inputClass =
  "w-full rounded-xl border border-mist-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition placeholder:text-slate-400 focus:border-royal-600 focus:ring-2 focus:ring-royal-100";

const labelClass = "mb-1.5 block text-sm font-semibold text-navy-900";

/**
 * Demonstration contact form. No backend is wired up: submitting only
 * validates locally and shows a success state. Nothing is sent or stored.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<(typeof SUBJECTS)[number]>("Booking question");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please tell us your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please write at least a few words (10 characters or more).";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSent(true);
    }
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-mist-200 bg-mist-50 p-8 text-center sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy-900">
          <CheckCircle2 className="h-8 w-8 text-gold-400" aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold text-navy-900">
          Thanks, {name.trim().split(" ")[0]} — message received.
        </h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-slate-600">
          This is a demonstration form, so your message was not actually sent
          anywhere or stored. In the live RoomFinder it would go straight to
          our support team, who reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setName("");
            setEmail("");
            setMessage("");
            setErrors({});
          }}
          className="mt-6 rounded-full border-2 border-navy-900 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-mist-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-xl font-extrabold text-navy-900">Send us a message</h2>
      <p className="mt-1 text-sm text-slate-600">
        We read every message. Fields marked * are required.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Adaeze Okafor"
            className={cn(inputClass, errors.name && "border-red-400 focus:border-red-500")}
            autoComplete="name"
          />
          {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={cn(inputClass, errors.email && "border-red-400 focus:border-red-500")}
            autoComplete="email"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subject" className={labelClass}>
          Subject
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value as (typeof SUBJECTS)[number])}
          className={inputClass}
        >
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClass}>
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you need help with…"
          className={cn(
            inputClass,
            "resize-y",
            errors.message && "border-red-400 focus:border-red-500"
          )}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-600 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-royal-700 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden />
        Send message
      </button>
      <p className="mt-4 text-xs leading-relaxed text-slate-400">
        Demonstration form: nothing is sent or stored when you submit.
      </p>
    </form>
  );
}
