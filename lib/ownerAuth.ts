/**
 * Owner sign-in identity: one field accepts an email OR a username.
 *
 * Supabase Auth only signs users in with an email address, so a
 * username is mapped to an internal email address:
 *
 *   <username>@roomfinder.local
 *
 * The domain is internal-only — no mail is ever sent there, and no
 * real email address can collide with it (".local" is not a public
 * suffix). The chosen username is stored on the profiles row
 * (profiles.username, added in migration 002) so the owner can be
 * shown and found by it.
 *
 * Any valid email address is accepted — the address is never
 * restricted to gmail.com or any other provider. A username is
 * 3–30 characters, letters/digits/dots/underscores/hyphens, starting
 * with a letter or digit. Usernames are lowercased before use, so
 * "Adaeze" and "adaeze" are the same account.
 *
 * One consequence to know: a username account can only sign in
 * immediately if email confirmation is switched OFF in the Supabase
 * project (Dashboard > Authentication > Providers > Email). With
 * confirmation ON, Supabase holds the session until the confirmation
 * link is clicked — and no link can reach a @roomfinder.local
 * address. The sign-up form says so plainly when that happens; an
 * owner who signs up with a real email address is unaffected.
 */

export const USERNAME_AUTH_DOMAIN = "roomfinder.local";

/** Names nobody may register as a username, to avoid confusion. */
const RESERVED_USERNAMES = new Set([
  "admin",
  "administrator",
  "roomfinder",
  "support",
  "help",
  "owner",
  "system",
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_RE = /^[a-z0-9][a-z0-9._-]{2,29}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function isValidUsername(value: string): boolean {
  const name = value.trim().toLowerCase();
  return USERNAME_RE.test(name) && !RESERVED_USERNAMES.has(name);
}

export function usernameError(value: string): string {
  const name = value.trim().toLowerCase();
  if (name.length < 3 || name.length > 30) {
    return "Username must be 3–30 characters.";
  }
  if (!USERNAME_RE.test(name)) {
    return "Usernames use letters, numbers, dots, underscores and hyphens, and start with a letter or number.";
  }
  if (RESERVED_USERNAMES.has(name)) {
    return "That username is reserved — pick another one.";
  }
  return "Enter a valid email address or username.";
}

/** The internal Auth email for a username (lowercased first). */
export function internalEmailForUsername(username: string): string {
  return `${username.trim().toLowerCase()}@${USERNAME_AUTH_DOMAIN}`;
}

export type ResolvedIdentifier =
  | {
      kind: "email";
      /** The address Auth signs in with. */
      authEmail: string;
      /** Local part when it is a usable username, else null. */
      username: string | null;
    }
  | {
      kind: "username";
      /** The internal email Auth signs in with. */
      authEmail: string;
      username: string;
    };

/**
 * Turn what the owner typed into the email Supabase Auth needs, plus
 * the username to store on the profile. Returns an error string when
 * the value is neither a valid email nor a valid username.
 */
export function resolveOwnerIdentifier(
  value: string
): ResolvedIdentifier | { error: string } {
  const typed = value.trim();
  if (typed.includes("@")) {
    if (!isValidEmail(typed)) {
      return { error: "Enter a valid email address." };
    }
    const authEmail = typed.toLowerCase();
    const local = authEmail.split("@")[0] ?? "";
    return {
      kind: "email",
      authEmail,
      username: isValidUsername(local) ? local : null,
    };
  }
  if (!isValidUsername(typed)) {
    return { error: usernameError(typed) };
  }
  const username = typed.toLowerCase();
  return { kind: "username", authEmail: internalEmailForUsername(username), username };
}
