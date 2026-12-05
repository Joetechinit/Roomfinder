/**
 * Owner identity validation for the "List your property" flow.
 *
 * The owner registers with TWO fields — username and email — and
 * the email must be real: RoomFinder sends a sign-in link to it, and
 * the owner signs in by clicking that link afterwards. No password,
 * no code to type in.
 *
 * The username is collected for the profile only (shown on the owner
 * account, used to address the owner). It is NEVER used to sign in
 * and NEVER mapped to an internal email address — an earlier version
 * of this file mapped usernames to <username>@roomfinder.local, which
 * cannot receive a verification code, so that scheme was removed
 * (2026-12-03). Login and verification always use the real email.
 *
 * Any valid email address is accepted — the address is never
 * restricted to gmail.com or any other provider. A username is
 * 3–30 characters, letters/digits/dots/underscores/hyphens, starting
 * with a letter or digit. Usernames are lowercased before use, so
 * "Adaeze" and "adaeze" are the same name.
 */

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
  return "Enter a valid username.";
}
