import { clearSession, refreshSession, saveSession } from "../modules/auth";
import { setSessionProvider } from "../shared/api";
import type { AppStore } from "./store";

/**
 * Connects the signed-in session to the two things outside Redux that need it. Called once, right
 * after the store is created.
 *
 * 1. The HTTP client, which sends the access token and renews it when it has expired.
 * 2. The browser's storage, so the session survives a page refresh.
 */
export function connectSession(store: AppStore): void {
  setSessionProvider({
    getAccessToken: () => store.getState().auth.tokens?.accessToken ?? null,
    renewAccessToken: async () => {
      const result = await store.dispatch(refreshSession());
      return refreshSession.fulfilled.match(result)
        ? result.payload.tokens.accessToken
        : null;
    },
  });

  // Write to storage only when the session itself changed, not on every action in the app.
  let saved = store.getState().auth;
  store.subscribe(() => {
    const { user, tokens, rememberMe } = store.getState().auth;
    if (
      user === saved.user &&
      tokens === saved.tokens &&
      rememberMe === saved.rememberMe
    ) {
      return;
    }
    saved = store.getState().auth;
    if (user && tokens) saveSession({ user, tokens }, rememberMe);
    else clearSession();
  });
}
