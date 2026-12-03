# Google sign-in setup for RoomFinder

The "Continue with Google" button is built with Supabase Auth — no
NextAuth, no Clerk. But Google sign-in only works after Joel does
these steps once, in the Google Cloud Console and the Supabase
Dashboard. Until then, the button shows "Google sign-in is not set
up yet" when tapped — it never fails silently.

## 1. Google Cloud Console — create the OAuth client

1. Open https://console.cloud.google.com/ and sign in with the
   Google account that owns the RoomFinder project
   (joetechorg@gmail.com).
2. At the top, pick the project (or create one: New Project, name
   it "RoomFinder").
3. Left menu → **APIs & Services → Credentials**.
4. **+ Create Credentials → OAuth client ID**.
5. If asked for the consent screen first: User Type **External**,
   fill in App name "RoomFinder" and your email, save.
6. Application type: **Web application**. Name it "RoomFinder web".
7. Under **Authorized redirect URIs**, add exactly this one:

   `https://bpvddmtovckvcwvsimrq.supabase.co/auth/v1/callback`

   (That is the RoomFinder Supabase project's own callback address —
   Google sends the user back to Supabase, and Supabase sends them
   on to the site. Do not put the roomfinder-zeta.vercel.app address
   here.)
8. Click **Create**. Copy the **Client ID** and **Client Secret**
   that appear.

## 2. Supabase Dashboard — turn Google on

1. Open https://supabase.com/dashboard/project/bpvddmtovckvcwvsimrq/auth/providers
   (the RoomFinder project, joetechorg@gmail.com).
2. Find **Google** in the provider list and turn it **on**.
3. Paste the **Client ID** and **Client Secret** from step 1 and
   save.

## 3. Supabase Dashboard — allow the site as a redirect

1. Still in the Supabase Dashboard, go to **Authentication →
   URL Configuration**:
   https://supabase.com/dashboard/project/bpvddmtovckvcwvsimrq/auth/url-configuration
2. **Site URL**: `https://roomfinder-zeta.vercel.app`
3. Under **Redirect URLs**, add:

   `https://roomfinder-zeta.vercel.app/auth/callback`

   (For testing on a laptop, also add
   `http://localhost:3000/auth/callback`.)
4. Save.

## 4. Test it

1. Open https://roomfinder-zeta.vercel.app/auth/signup and tap
   **Continue with Google**. Pick a Google account — a guest
   account is created and you land on your account page.
2. Open https://roomfinder-zeta.vercel.app/auth/list-property and
   tap **Continue with Google**. A hotel owner account is created
   and you land on the two-option screen (edit an existing hotel,
   or register a new one).

## If it does not work

- The button says "Google sign-in is not set up yet": step 2 was
  not done, or the Client ID / Secret was pasted wrong — check
  them character by character.
- Google shows "redirect_uri_mismatch": the redirect URI in step
  1 does not match exactly — it must be the
  `...supabase.co/auth/v1/callback` address, with no trailing
  slash.
- The site shows an error after Google: the redirect URL in step
  3 is missing — add
  `https://roomfinder-zeta.vercel.app/auth/callback`.

## Notes

- Google sign-in never changes an existing account's role. A guest
  who signs in with Google from the owner page keeps the guest
  role; the page offers the one-tap switch to a hotel owner
  account instead.
- The email flows are untouched: guests can still sign up with
  email and password, and owners can still register with username,
  email and password plus the 6-digit email code.
