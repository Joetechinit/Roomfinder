import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Crown,
  KeyRound,
  Palmtree,
  Sparkles,
  Wallet,
} from "lucide-react";
import type { AccommodationType } from "@/types";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

const CATEGORIES: {
  type: AccommodationType;
  description: string;
  icon: typeof Crown;
  image: string;
}[] = [
  {
    type: "Luxury",
    description: "Five-star comfort and service",
    icon: Crown,
    image: img("photo-1584132967334-10e028bd69f7"),
  },
  {
    type: "Budget",
    description: "Clean, comfortable, great value",
    icon: Wallet,
    image: img("photo-1560448204-e02f11c3d0e2"),
  },
  {
    type: "Resort",
    description: "Pools, gardens and slow days",
    icon: Palmtree,
    image: img("photo-1520250497591-112f2f40a3f4"),
  },
  {
    type: "Apartment",
    description: "Space, kitchens and privacy",
    icon: Building2,
    image: img("photo-1502672260266-1c1ef2d93688"),
  },
  {
    type: "Shortlet",
    description: "Flexible stays, home-style living",
    icon: KeyRound,
    image: img("photo-1522708323590-d24dbb6b0267"),
  },
  {
    type: "Boutique",
    description: "Small stays with big character",
    icon: Sparkles,
    image: img("photo-1493809842364-78817add7ffb"),
  },
];

export function Categories() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="categories-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-600">
          Browse by style
        </p>
        <h2
          id="categories-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
        >
          Accommodation categories
        </h2>
        <p className="mt-2 max-w-xl text-slate-600">
          Whatever your trip looks like, there is a stay to match it.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ type, description, icon: Icon, image }) => (
            <Link
              key={type}
              href={`/hotels?type=${type}`}
              className="group relative block h-44 overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-xl"
            >
              <Image
                src={image}
                alt={`${type} accommodation in Nigeria`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-start gap-3 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur">
                  <Icon className="h-5.5 w-5.5" aria-hidden />
                </span>
                <span>
                  <span className="block text-lg font-bold text-white">
                    {type} Hotels
                  </span>
                  <span className="block text-sm text-white/80">{description}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
