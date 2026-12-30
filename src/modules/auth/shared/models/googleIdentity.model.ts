/*
 * The part of Google Identity Services (the script at https://accounts.google.com/gsi/client) that
 * this app uses. Google adds `window.google` once the script has loaded.
 */

export interface GoogleCredentialResponse {
  /* The ID token (a signed JWT) that the backend checks with Google's public keys */
  credential: string;
}

export interface GoogleIdConfiguration {
  client_id: string;
  /* Called when the user picks a Google account in the button's popup */
  callback: (response: GoogleCredentialResponse) => void;
  auto_select?: boolean;
}

/* "signin_with" reads "Sign in with Google", "signup_with" reads "Sign up with Google" */
export type GoogleButtonText = "signin_with" | "signup_with";

export interface GoogleButtonConfiguration {
  type: "standard";
  theme: "outline" | "filled_blue" | "filled_black";
  size: "large" | "medium" | "small";
  shape: "rectangular" | "pill";
  logo_alignment: "left" | "center";
  text: GoogleButtonText;
  /* In pixels, between 200 and 400 */
  width: number;
}

export interface GoogleAccountsId {
  initialize: (configuration: GoogleIdConfiguration) => void;
  renderButton: (
    parent: HTMLElement,
    options: GoogleButtonConfiguration,
  ) => void;
}

declare global {
  interface Window {
    google?: { accounts: { id: GoogleAccountsId } };
  }
}
