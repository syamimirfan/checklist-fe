import type { SessionProvider } from "./models/api.model";

let provider: SessionProvider | null = null;

/*
 * Called once at startup (see `app/session.ts`), so the HTTP client can send and renew the access
 * token without knowing anything about Redux.
 */
export function setSessionProvider(next: SessionProvider): void {
  provider = next;
}

export function getSessionProvider(): SessionProvider | null {
  return provider;
}
