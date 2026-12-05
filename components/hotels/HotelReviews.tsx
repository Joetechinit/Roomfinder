"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import type { HotelReview, Review } from "@/types";

const RATING_LABELS: Record<number, string> = {
  5: "5 stars, excellent",
  4: "4 stars, very good",
  3: "3 stars, good",
  2: "2 stars, poor",
  1: "1 star, terrible",
};

function formatReviewDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating
              ? "h-4 w-4 fill-gold-500 text-gold-500"
              : "h-4 w-4 fill-mist-200 text-mist-200"
          }
          aria-hidden
        />
      ))}
    </span>
  );
}

/**
 * Reviews — the write-a-review form first, with approved guest
 * reviews listed below it, or "No reviews yet. Be the first to
 * review this hotel." Approved reviews come from GET /api/reviews;
 * the form posts to POST /api/reviews and the review stays pending
 * until an admin approves it from /admin/reviews — so the note
 * "Reviews are checked before they appear on the page." is
 * literally true.
 *
 * `demoReviews` are the old demonstration reviews for a verified
 * hotel: they show only when no approved real review exists, and
 * are labelled as demonstrations so a guest never mistakes them
 * for real stays.
 */
export function HotelReviews({
  hotelSlug,
  hotelName,
  demoReviews = [],
}: {
  hotelSlug: string;
  hotelName: string;
  demoReviews?: Review[];
}) {
  const [reviews, setReviews] = useState<HotelReview[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/reviews?slug=${encodeURIComponent(hotelSlug)}`)
      .then((res) => (res.ok ? res.json() : { reviews: [] }))
      .then((data: { reviews?: HotelReview[] }) => {
        if (!cancelled) {
          setReviews(Array.isArray(data.reviews) ? data.reviews : []);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, [hotelSlug]);

  async function submitReview(event: React.FormEvent) {
    event.preventDefault();
    setFormError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hotelSlug, name, rating, review }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(
          typeof data.error === "string" && data.error
            ? data.error
            : "Your review could not be saved. Please try again."
        );
      }
      setSubmitted(true);
      setName("");
      setRating(5);
      setReview("");
    } catch (e) {
      setFormError(
        e instanceof Error ? e.message : "Your review could not be saved."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const showDemo = loaded && reviews.length === 0 && demoReviews.length > 0;

  return (
    <section className="mt-10">
      <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">
        Reviews
      </h2>

      <h3 className="mt-5 text-lg font-extrabold text-navy-900">
        Write a review
      </h3>
      {submitted ? (
        <p className="mt-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
          Thank you — your review is with our team and will appear on
          this page once it has been checked.
        </p>
      ) : (
        <form onSubmit={submitReview} className="mt-4 max-w-xl space-y-4">
          <div>
            <label
              htmlFor="review-name"
              className="block text-sm font-bold text-navy-900"
            >
              Your name
            </label>
            <input
              id="review-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              maxLength={60}
              className="mt-1.5 w-full rounded-xl border border-mist-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600 focus:ring-2 focus:ring-royal-600/20"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="review-rating"
              className="block text-sm font-bold text-navy-900"
            >
              Your rating
            </label>
            <select
              id="review-rating"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-mist-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-royal-600 focus:ring-2 focus:ring-royal-600/20"
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {RATING_LABELS[value]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="review-text"
              className="block text-sm font-bold text-navy-900"
            >
              Your review
            </label>
            <textarea
              id="review-text"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              required
              minLength={10}
              maxLength={1000}
              rows={5}
              className="mt-1.5 w-full resize-y rounded-xl border border-mist-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600 focus:ring-2 focus:ring-royal-600/20"
              placeholder={`How was your stay at ${hotelName}?`}
            />
          </div>
          {formError && (
            <p role="alert" className="text-sm font-semibold text-red-600">
              {formError}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Submitting…" : "Submit review"}
          </button>
          <p className="text-sm text-slate-500">
            Reviews are checked before they appear on the page.
          </p>
        </form>
      )}

      {/* Approved guest reviews, below the form. */}
      {!loaded ? (
        <div className="mt-8 animate-pulse space-y-3" aria-busy="true">
          <div className="h-4 w-2/3 rounded bg-mist-100" />
          <div className="h-20 rounded-2xl bg-mist-100" />
        </div>
      ) : reviews.length > 0 ? (
        <div className="mt-8 space-y-4">
          {reviews.map((r) => (
            <article
              key={r.id}
              className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-bold text-navy-900">{r.guestName}</p>
                <Stars rating={r.rating} />
                <span className="ml-auto text-xs text-slate-400">
                  {formatReviewDate(r.createdAt)}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {r.review}
              </p>
            </article>
          ))}
        </div>
      ) : showDemo ? (
        <div className="mt-8 space-y-4">
          <p className="text-xs font-medium text-slate-400">
            Demonstration reviews — not real guest stays.
          </p>
          {demoReviews.map((r) => (
            <article
              key={r.id}
              className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-bold text-navy-900">{r.guestName}</p>
                <Stars rating={Math.round(r.rating / 2)} />
                <span className="ml-auto text-xs text-slate-400">{r.date}</span>
              </div>
              <h3 className="mt-2 text-base font-bold text-navy-900">
                {r.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {r.comment}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8 text-base text-slate-600">
          No reviews yet. Be the first to review this hotel.
        </p>
      )}
    </section>
  );
}
