import { verifyEmailRequest } from "../../../shared/authApi";

/**
 * The requests being made right now, by token. A verification link works only once, and React
 * StrictMode mounts the page's effect twice in dev, so asking again for a token that is in flight
 * joins that request instead of sending a second one (which the backend would refuse). Once it
 * settles, the next call is a fresh request.
 */
const inFlight = new Map<string, Promise<void>>();

export function verifyEmail(token: string): Promise<void> {
  const running = inFlight.get(token);
  if (running) return running;

  const request = verifyEmailRequest(token).finally(() => {
    inFlight.delete(token);
  });
  inFlight.set(token, request);
  return request;
}
