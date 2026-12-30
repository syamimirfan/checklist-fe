/**
 * STEP 1 — WHERE THE URL COMES FROM.
 * The only place the app reads the API address. It comes from `CHECKLIST_BASE_URL`
 * (`.env.development` for `npm run dev`, `.env.production` for a deployed build); Vite exposes
 * it because `envPrefix` in vite.config.ts is `CHECKLIST_`.
 * The trailing slash is trimmed so `${apiBaseUrl}${path}` never doubles it.
 */
export const apiBaseUrl = (import.meta.env.CHECKLIST_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);

/**
 * The Google OAuth client ID that "Sign in with Google" uses (`CHECKLIST_GOOGLE_CLIENT_ID`). It must
 * be the same one the backend has as `GOOGLE_CLIENT_ID`, because the backend only accepts tokens issued
 * for that client. It is a public identifier, not a secret. Empty means Google sign-in isn't set up.
 */
export const googleClientId = import.meta.env.CHECKLIST_GOOGLE_CLIENT_ID ?? "";
