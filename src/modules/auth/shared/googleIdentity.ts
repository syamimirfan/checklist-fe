import { googleClientId } from "../../../shared/config/env";
import {
  googleScriptLoadError,
  googleScriptUrl,
} from "./constants/google.const";
import type { GoogleAccountsId } from "./models/googleIdentity.model";

/** The script being loaded right now, if any, so every button shares one load. */
let loading: Promise<GoogleAccountsId> | null = null;

/** Google is set up once, however many buttons come and go: a second `initialize` makes Google log a warning. */
let initialized = false;

/** Who receives the ID token when the user picks an account. The button on screen puts itself here. */
let credentialHandler: ((idToken: string) => void) | null = null;

function loadScript(): Promise<GoogleAccountsId> {
  const loaded = window.google?.accounts.id;
  if (loaded) return Promise.resolve(loaded);

  loading ??= new Promise<GoogleAccountsId>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = googleScriptUrl;
    script.async = true;

    const fail = () => {
      script.remove();
      loading = null; // so the next try loads it again
      reject(new Error(googleScriptLoadError));
    };
    script.onload = () => {
      const accounts = window.google?.accounts.id;
      if (accounts) resolve(accounts);
      else fail();
    };
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return loading;
}

/** Loads Google's script and sets it up, once, with this app's client ID. */
export async function prepareGoogle(): Promise<GoogleAccountsId> {
  const accounts = await loadScript();
  if (!initialized) {
    accounts.initialize({
      client_id: googleClientId,
      auto_select: false,
      callback: (response) => credentialHandler?.(response.credential),
    });
    initialized = true;
  }
  return accounts;
}

export function setCredentialHandler(
  handler: ((idToken: string) => void) | null,
): void {
  credentialHandler = handler;
}
