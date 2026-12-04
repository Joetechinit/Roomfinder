/**
 * RoomFinder hotel IDs — HTL-XXXXXX.
 *
 * Every hotel on RoomFinder carries one stable public ID, e.g.
 * HTL-7K2Q9X. It is assigned when a hotel is listed or claimed, is
 * unique across all properties, and is shown in the owner dashboard
 * and on the listing once the hotel is verified. Guests and owners
 * can quote it instead of a name when they contact the team.
 *
 * The six characters use an unambiguous alphabet (no 0/O, no 1/I),
 * so an ID read over the phone still works.
 *
 * Pure module — no Next.js or Supabase imports — so the generator
 * can be unit-tested with plain node.
 */

/** The six-character alphabet for hotel IDs. */
const HOTEL_ID_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** One random hotel ID, e.g. HTL-7K2Q9X. Called in event handlers and API routes only. */
export function generateHotelId(): string {
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += HOTEL_ID_CHARS[Math.floor(Math.random() * HOTEL_ID_CHARS.length)];
  }
  return `HTL-${suffix}`;
}

/** The shape the ID check needs from the Supabase client — kept
 *  minimal so this module stays dependency-free. The query builder
 *  returns thenables (PromiseLike), not real Promises, so the
 *  interface uses PromiseLike throughout. */
interface HotelIdClient {
  from: (table: string) => {
    select: (columns: string) => {
      eq: (column: string, value: string) => {
        maybeSingle: () => PromiseLike<{ data: unknown; error: unknown }>;
      };
    };
    update: (values: Record<string, string>) => {
      eq: (column: string, value: string) => PromiseLike<{ error: unknown }>;
    };
  };
}

/**
 * The hotel ID for one property: the existing one when the property
 * already has it, otherwise a freshly generated unique one, stored
 * on the property. Returns null when the ID cannot be stored (for
 * example the hotel_id column has not been added yet — migration 003
 * not run). A null never blocks a claim: the ID is backfilled by
 * migration 003 and shown as soon as it exists.
 */
export async function ensureHotelId(
  supabase: HotelIdClient,
  propertyId: string,
  currentId?: string | null
): Promise<string | null> {
  if (currentId) return currentId;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const candidate = generateHotelId();
    try {
      const { data } = await supabase
        .from("properties")
        .select("id")
        .eq("hotel_id", candidate)
        .maybeSingle();
      if (data) continue; // Taken — try another.
      const { error } = await supabase
        .from("properties")
        .update({ hotel_id: candidate })
        .eq("id", propertyId);
      if (error) return null;
      return candidate;
    } catch {
      return null;
    }
  }
  return null;
}
