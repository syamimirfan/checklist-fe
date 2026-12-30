import { useEffect, useState } from "react";
import { ApiError } from "../../../../../shared/api";
import { checkResetLinkRequest } from "../../../shared/authApi";
import { invalidResetLinkCode } from "../constants/resetPassword.const";
import type { ResetLinkState } from "../models/resetPassword.model";

/**
 * Asks the backend, when the page opens, whether the emailed link can still be used (this uses
 * nothing up), so a dead link is reported before a password is typed. It also flips to "expired"
 * by itself if the page stays open until the link runs out.
 */
export function useResetLink(token: string): ResetLinkState {
  const [state, setState] = useState<ResetLinkState>({ status: "checking" });

  useEffect(() => {
    if (!token) return;
    // In dev, StrictMode runs this effect, cleans it up, and runs it again; `ignore` makes the
    // discarded first run drop its result (and never start a timer).
    let ignore = false;
    let expiryTimer: number | undefined;
    checkResetLinkRequest(token)
      .then((secondsLeft) => {
        if (ignore) return;
        setState({ status: "valid" });
        expiryTimer = window.setTimeout(
          () => setState({ status: "expired" }),
          secondsLeft * 1000,
        );
      })
      .catch((error) => {
        if (ignore) return;
        // Only the backend saying the link is dead counts. If it couldn't be asked (offline, too many
        // requests), show the form anyway: submitting the new password finds out.
        const isDead =
          error instanceof ApiError && error.code === invalidResetLinkCode;
        setState({ status: isDead ? "expired" : "valid" });
      });
    return () => {
      ignore = true;
      window.clearTimeout(expiryTimer);
    };
  }, [token]);

  return state;
}
