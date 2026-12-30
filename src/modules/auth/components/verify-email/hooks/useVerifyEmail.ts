import { useEffect, useState } from "react";
import { verifyEmailFailedMessage } from "../constants/verifyEmail.const";
import type { VerifyEmailState } from "../models/verifyEmail.model";
import { verifyEmail } from "../services/verifyEmail.service";

/** Verifies the email address as soon as the page opens: following the emailed link is the user's confirmation. */
export function useVerifyEmail(token: string): VerifyEmailState {
  const [state, setState] = useState<VerifyEmailState>({ status: "loading" });

  useEffect(() => {
    if (!token) return;
    // In dev, StrictMode runs this effect, cleans it up, and runs it again. `verifyEmail` hands both
    // runs the same single request; `ignore` makes the discarded first run drop its result.
    let ignore = false;
    verifyEmail(token)
      .then(() => {
        if (!ignore) setState({ status: "success" });
      })
      .catch((error) => {
        if (ignore) return;
        setState({
          status: "error",
          message: error instanceof Error ? error.message : verifyEmailFailedMessage,
        });
      });
    return () => {
      ignore = true;
    };
  }, [token]);

  return state;
}
