/// <reference types="vite/client" />

/** The env vars the app reads (see `.env.development`). Vite only exposes names starting with `envPrefix` (`CHECKLIST_`, set in vite.config.ts). */
interface ImportMetaEnv {
  /** Base URL of the checklist-be API, including `/api`, e.g. `http://localhost:8000/api`. */
  readonly CHECKLIST_BASE_URL?: string;
  /** The Google OAuth client ID (type "Web application") for "Sign in with Google": the same one the backend has as `GOOGLE_CLIENT_ID`. */
  readonly CHECKLIST_GOOGLE_CLIENT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
