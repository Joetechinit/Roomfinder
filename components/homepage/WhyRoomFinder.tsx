import {
  CalendarCheck2,
  Compass,
  Headphones,
  Search,
  Wallet,
} from "lucide-react";

const POINTS = [
  {
    icon: Search,
    title: "Easy hotel discovery",
    text: "Search by city, price or style and compare real options in seconds — no endless scrolling.",
  },
  {
    icon: CalendarCheck2,
    title: "Convenient booking",
    text: "Clear dates, clear prices and instant confirmation. Booking takes minutes, not hours.",
  },
  {
    icon: Wallet,
    title: "Stays for every budget",
    text: "From smart budget rooms to five-star luxury — honest prices in naira, with no hidden fees.",
  },
  {
    icon: Compass,
    title: "Useful destination information",
    text: "Neighbourhood guides, nearby attractions and honest local tips for every city we cover.",
  },
  {
    icon: Headphones,
    title: "Customer support",
    text: "Real people, on phone, email and WhatsApp, ready to help before, during and after your stay.",
  },
];

export function WhyRoomFinder() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-600">
            Why RoomFinder?
          </p>
          <h2
            id="why-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
          >
            Booking a hotel should feel this simple
          </h2>
          <p className="mt-2 text-slate-600">
            We built RoomFinder around one idea: finding a great place to stay
            in Nigeria should be easy, honest and fast.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-mist-200 bg-mist-50 p-5 transition-shadow hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-600 text-white">
                <Icon className="h-5.5 w-5.5" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-bold text-navy-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
