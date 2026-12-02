/**
 * Generate supabase/seed.sql from the demo data files.
 *
 * Run: npx tsx scripts/generate-seed.ts
 *
 * The seed inserts the 16 Lagos properties (with their 3 derived rooms
 * each) and the 8 event halls into the tables created by
 * supabase/migrations/001_initial_schema.sql. It is idempotent: re-running
 * the seed skips slugs that already exist.
 *
 * This script only WRITES a .sql file. It never touches the database.
 * Joel runs the file in the Supabase SQL Editor.
 */
import { randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { hotels } from "@/data/hotels";
import { halls } from "@/data/halls";
import { getRoomsForHotel } from "@/data/rooms";

const q = (value: string): string => `'${value.replace(/'/g, "''")}'`;

const textArray = (values: string[]): string =>
  values.length === 0
    ? "'{}'::text[]"
    : `ARRAY[${values.map(q).join(", ")}]::text[]`;

const lines: string[] = [
  "-- RoomFinder seed data — generated from data/hotels.ts, data/halls.ts and data/rooms.ts.",
  "-- Run AFTER supabase/migrations/001_initial_schema.sql in the SQL Editor.",
  "-- Demonstration listings (invented Lagos properties and halls), not real inventory.",
  "-- Idempotent: slugs that already exist are skipped.",
  "",
];

for (const hotel of hotels) {
  const id = randomUUID();
  lines.push(
    `insert into public.properties (id, slug, name, property_type, city, area, address, stars, rating, reviews_count, price_per_night, image, facilities, description) values (` +
      [
        q(id),
        q(hotel.slug),
        q(hotel.name),
        q(hotel.type),
        q(hotel.city),
        q(hotel.area),
        q(`${hotel.area}, Lagos, Nigeria`),
        String(hotel.stars),
        String(hotel.rating),
        String(hotel.reviewsCount),
        String(hotel.pricePerNight),
        q(hotel.image),
        textArray(hotel.facilities),
        q(hotel.description),
      ].join(", ") +
      `) on conflict (slug) do nothing;`,
  );
  for (const room of getRoomsForHotel(hotel)) {
    lines.push(
      `insert into public.rooms (id, property_id, slug, name, description, capacity, bed_type, size_sqm, price_per_night, image, facilities) values (` +
        [
          q(randomUUID()),
          // Look the property up by slug so a re-run still links correctly
          // when the property insert above was skipped as a conflict.
          `(select id from public.properties where slug = ${q(hotel.slug)})`,
          q(room.id),
          q(room.name),
          q(room.description),
          String(room.capacity),
          q(room.bedType),
          String(room.sizeSqm),
          String(room.pricePerNight),
          q(room.image),
          textArray(room.facilities),
        ].join(", ") +
        `) on conflict (slug) do nothing;`,
    );
  }
}

lines.push("");

for (const hall of halls) {
  lines.push(
    `insert into public.halls (id, slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description) values (` +
      [
        q(randomUUID()),
        q(hall.slug),
        q(hall.name),
        q(hall.city),
        q(hall.area),
        String(hall.capacity),
        String(hall.rating),
        String(hall.reviewsCount),
        String(hall.pricePerDay),
        q(hall.image),
        textArray(hall.facilities),
        q(hall.description),
      ].join(", ") +
      `) on conflict (slug) do nothing;`,
  );
}

const outPath = join(process.cwd(), "supabase", "seed.sql");
writeFileSync(outPath, lines.join("\n") + "\n");
console.log(`Wrote ${outPath} (${hotels.length} properties, ${halls.length} halls)`);
