"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type FaqCategory = "Booking" | "Payments" | "Cancellation" | "Account" | "Listing";

interface Faq {
  category: FaqCategory;
  question: string;
  answer: string;
}

const FAQS: Faq[] = [
  {
    category: "Booking",
    question: "How do I book a hotel on RoomFinder?",
    answer:
      "Search by destination and dates, pick a hotel, choose a room and fill in your details at checkout. You get a booking reference instantly. In this demo no real booking is made and no money moves.",
  },
  {
    category: "Booking",
    question: "Do I need an account to book?",
    answer:
      "No — you can book as a guest. Creating a free account just makes it easier: your bookings, saved hotels and notifications all live in one dashboard.",
  },
  {
    category: "Booking",
    question: "Can I change my check-in or check-out dates?",
    answer:
      "Yes, as long as the hotel's cancellation window is still open. Open the booking in your dashboard and request a date change — the hotel confirms the new dates and any price difference.",
  },
  {
    category: "Payments",
    question: "How do I pay for my booking?",
    answer:
      "In the live RoomFinder you will be able to pay with a card, bank transfer or Paystack and Flutterwave. This demo only shows the payment options — no payment is ever processed.",
  },
  {
    category: "Payments",
    question: "Is it safe to pay online?",
    answer:
      "Yes. Payments in the live product are handled by licensed Nigerian payment providers over encrypted connections, and RoomFinder never stores your card details.",
  },
  {
    category: "Payments",
    question: "Can I pay at the hotel instead?",
    answer:
      "Many hotels offer pay-at-hotel. Choose it at checkout and you pay the hotel directly when you arrive — but the hotel may ask for a card to guarantee the room.",
  },
  {
    category: "Cancellation",
    question: "What is the cancellation policy?",
    answer:
      "It depends on the hotel and the room you picked. Most rooms on RoomFinder offer free cancellation up to 48 hours before check-in; the exact window is shown on the room before you book.",
  },
  {
    category: "Cancellation",
    question: "How do I cancel a booking?",
    answer:
      "Open My Bookings in your account, choose the booking and tap Cancel. If the free-cancellation window has passed, the hotel's cancellation fee applies as shown at booking.",
  },
  {
    category: "Account",
    question: "How do I save a hotel for later?",
    answer:
      "Tap the heart on any hotel card. Saved hotels appear under Saved Hotels in your account, so you can compare them when you are ready to book.",
  },
  {
    category: "Account",
    question: "I forgot my password. What do I do?",
    answer:
      "Use the “Forgot password” link on the sign-in page and we will email you a reset link. If the email does not arrive, check your spam folder or contact support.",
  },
  {
    category: "Listing",
    question: "How do I list my hotel on RoomFinder?",
    answer:
      "Go to List Your Property, create your owner account with a username and email — we send a sign-in link to your email, click it and you are in, no password needed — then either claim your hotel or add it as new. Our team reviews every listing before it goes live — usually within 2 business days.",
  },
  {
    category: "Listing",
    question: "Does RoomFinder charge hotels to list?",
    answer:
      "Listing is free. RoomFinder earns a commission only when a guest actually books and stays — you never pay for a listing that brings no guests.",
  },
];

const CATEGORIES: ("All" | FaqCategory)[] = [
  "All",
  "Booking",
  "Payments",
  "Cancellation",
  "Account",
  "Listing",
];

export function FaqAccordion() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const visible = FAQS.filter((f) => category === "All" || f.category === category);

  return (
    <div>
      {/* Category filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter questions by topic">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setCategory(c);
              setOpenIndex(0);
            }}
            aria-pressed={category === c}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              category === c
                ? "bg-navy-900 text-white"
                : "bg-mist-100 text-navy-900 hover:bg-royal-50 hover:text-royal-600"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Questions */}
      <div className="mt-6 space-y-3">
        {visible.map((faq, i) => {
          const open = openIndex === i;
          return (
            <div
              key={faq.question}
              className={cn(
                "overflow-hidden rounded-2xl border transition-colors",
                open ? "border-royal-600 bg-white shadow-sm" : "border-mist-200 bg-white"
              )}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-royal-600">
                    {faq.category}
                  </span>
                  <span className="font-bold text-navy-900">{faq.question}</span>
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-slate-500 transition-transform",
                    open && "rotate-180 text-royal-600"
                  )}
                  aria-hidden
                />
              </button>
              {open && (
                <p className="border-t border-mist-200 px-5 py-4 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
