import type { GoogleButtonText } from "./googleIdentity.model";

export interface GoogleSignInButtonProps {
  /* "signin_with" reads "Sign in with Google", "signup_with" reads "Sign up with Google" */
  text: GoogleButtonText;
  /* The label of the plain button shown instead when Google sign-in isn't set up (no client ID) */
  fallbackLabel: string;
  /* Called with the ID token Google returns when the user picks an account */
  onCredential: (idToken: string) => void;
  /* Called with a message when Google's button can't be shown or used */
  onError: (message: string) => void;
}
