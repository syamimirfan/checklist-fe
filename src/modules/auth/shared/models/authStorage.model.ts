import type { AuthSession } from "./authApi.model";

/* The session as saved in the browser, and whether it was saved to outlast the tab. */
export interface StoredSession {
  session: AuthSession;
  rememberMe: boolean;
}
