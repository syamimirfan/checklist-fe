/* What the page knows about the emailed link */
export type ResetLinkState =
  /* Still asking the backend */
  | { status: "checking" }
  /* The link can be used (or the backend couldn't be asked: submitting will find out) */
  | { status: "valid" }
  /* The link has expired, was already used, or never existed */
  | { status: "expired" };
