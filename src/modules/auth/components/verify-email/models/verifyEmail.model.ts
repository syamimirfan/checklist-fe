/* Where verifying the email address stands */
export type VerifyEmailState =
  | { status: "loading" }
  | { status: "success" }
  | { status: "error"; message: string };
