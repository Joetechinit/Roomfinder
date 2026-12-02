import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Rocket, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/info/PageHero";
import { RoleList } from "@/components/careers/RoleList";

export const metadata: Metadata = {
  title: "Careers — RoomFinder",
  description:
    "Join the team building Nigeria's simplest hotel booking platform — engineering, support, partnerships and content.",
};

const WHY_US = [
  {
    icon: Rocket,
    title: "Early and ambitious",
    body: "You will shape a product used by travellers across Nigeria from day one — not maintain someone else's legacy.",
  },
  {
    icon: HeartHandshake,
    title: "People first",
    body: "Travellers, hotels and teammates. We judge our work by how it feels to the people on the other side of the screen.",
  },
  {
    icon: TrendingUp,
    title: "Room to grow",
    body: "Nigeria today, Africa next. As the platform expands, so do the roles, the teams and the problems worth solving.",
  },
];

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        eyebrow="Careers"
        title="Build the future of travel in Africa with us."
        intro="RoomFinder is a small team with a big map. We are hiring the people who will take hotel booking in Nigeria — and then Africa — from good to effortless."
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=80"
        imageAlt="A team working together"
      />

      {/* Why us */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {WHY_US.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-mist-200 bg-mist-50 p-6"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900">
                <item.icon className="h-6 w-6 text-gold-400" aria-hidden />
              </span>
              <h2 className="mt-4 text-lg font-bold text-navy-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Team photo + roles */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                alt="Colleagues collaborating over a laptop"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
            <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-navy-900">
              How we work
            </h2>
            <p className="mt-2 leading-relaxed text-slate-600">
              Hybrid by default: our Lagos hub anchors the team, with field
              roles in the cities we serve and remote roles across Nigeria.
              We work in small teams, ship every week, and measure ourselves
              on traveller happiness — not hours at a desk.
            </p>
            <Link
              href="/about"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-royal-600 transition-colors hover:text-royal-700"
            >
              More about RoomFinder
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">
              Open roles
            </h2>
            <p className="mt-2 text-slate-600">
              Tap a role to see what the job involves.
            </p>
            <div className="mt-6">
              <RoleList />
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-slate-400">
          Demonstration listings: the roles on this page are examples of the
          kinds of jobs RoomFinder will hire for. No applications are being
          collected yet.
        </p>
      </section>
    </main>
  );
}
