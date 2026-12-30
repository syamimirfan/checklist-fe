import {
  clearSessionWarning,
  readSessionWarning,
  saveSessionWarning,
  storedSessionKey,
} from "./constants/authStorage.const";
import type { AuthSession } from "./models/authApi.model";
import type { StoredSession } from "./models/authStorage.model";

/**
 * Reads one browser storage. Anything missing, unreadable or half-written counts as "no session".
 * The storage is passed as a function because merely touching it can throw when the browser blocks it.
 */
function read(getStorage: () => Storage): AuthSession | null {
  try {
    const raw = getStorage().getItem(storedSessionKey);
    if (!raw) return null;
    const saved = JSON.parse(raw) as Partial<AuthSession>;
    return saved.user?.id &&
      saved.tokens?.accessToken &&
      saved.tokens.refreshToken
      ? { user: saved.user, tokens: saved.tokens }
      : null;
  } catch (error) {
    // Blocked, or the saved text isn't valid JSON. Not fatal: the user just has to sign in again.
    console.warn(readSessionWarning, error);
    return null;
  }
}

/** `localStorage` (kept after the browser closes) wins over `sessionStorage` (gone when the tab closes). */
export function loadSession(): StoredSession | null {
  const remembered = read(() => localStorage);
  if (remembered) return { session: remembered, rememberMe: true };
  const temporary = read(() => sessionStorage);
  return temporary ? { session: temporary, rememberMe: false } : null;
}

/**
 * Never throws: this runs inside the store's subscriber, where an exception would break every
 * dispatch. A failure only means the session won't survive a refresh.
 */
export function saveSession(session: AuthSession, rememberMe: boolean): void {
  clearSession();
  try {
    (rememberMe ? localStorage : sessionStorage).setItem(
      storedSessionKey,
      JSON.stringify(session),
    );
  } catch (error) {
    // Storage is full or blocked.
    console.warn(saveSessionWarning, error);
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(storedSessionKey);
    sessionStorage.removeItem(storedSessionKey);
  } catch (error) {
    // Blocked storage can't be read either, so a leftover session can't be picked up from it.
    console.warn(clearSessionWarning, error);
  }
}
