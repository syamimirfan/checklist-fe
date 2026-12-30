import { useEffect, useRef } from "react";
import { googleClientId } from "../../../shared/config/env";
import { useTheme } from "../../../shared/hooks/useTheme";
import {
  googleButtonLook,
  googleButtonMaxWidth,
  googleButtonMinWidth,
  googleButtonTheme,
  googleNotSetUpMessage,
  googleScriptLoadError,
} from "./constants/google.const";
import { prepareGoogle, setCredentialHandler } from "./googleIdentity";
import type { GoogleSignInButtonProps } from "./models/googleSignInButton.model";
import { SocialButton } from "./SocialButton";

/**
 * Google's own sign-in button. Google draws it (in an iframe) and hands back an ID token when the user
 * picks an account; Google's rules say the button is used as drawn, so it can't be restyled.
 * Without a client ID (`CHECKLIST_GOOGLE_CLIENT_ID`) it is the plain button, which says it isn't set up.
 */
export function GoogleSignInButton({
  text,
  fallbackLabel,
  onCredential,
  onError,
}: GoogleSignInButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  // Google is set up once and keeps calling what it was given then, so it is given a function that
  // reaches the latest callbacks. They see the page as it is now, such as the "keep me signed in" box.
  const latest = useRef({ onCredential, onError });
  useEffect(() => {
    latest.current = { onCredential, onError };
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return; // no client ID: the plain button is shown instead
    // In dev, StrictMode runs this effect, cleans it up, and runs it again. `ignore` makes the
    // discarded first run skip drawing, so the button isn't drawn twice.
    let ignore = false;
    prepareGoogle()
      .then((accounts) => {
        if (ignore) return;
        setCredentialHandler((idToken) => latest.current.onCredential(idToken));
        accounts.renderButton(container, {
          ...googleButtonLook,
          theme: googleButtonTheme[theme],
          text,
          width: Math.min(
            googleButtonMaxWidth,
            Math.max(googleButtonMinWidth, container.clientWidth),
          ),
        });
      })
      .catch((error) => {
        if (ignore) return;
        latest.current.onError(
          error instanceof Error ? error.message : googleScriptLoadError,
        );
      });
    return () => {
      ignore = true;
      setCredentialHandler(null);
      container.replaceChildren();
    };
  }, [text, theme]);

  if (!googleClientId) {
    return (
      <SocialButton icon="globe" onClick={() => onError(googleNotSetUpMessage)}>
        {fallbackLabel}
      </SocialButton>
    );
  }
  // `scheme-light` (color-scheme: light) keeps Google's iframe see-through on the dark page. A page and an
  // iframe with different color schemes make the browser paint the iframe on an opaque white box.
  return (
    <div
      ref={containerRef}
      className="flex min-h-10 justify-center scheme-light"
    />
  );
}
