import { loadSession } from "../authStorage";
import type { AuthState } from "../models/authSlice.model";

// A session saved by an earlier visit is picked up here, so a page refresh doesn't sign you out.
const stored = loadSession();

export const initialState: AuthState = {
  user: stored?.session.user ?? null,
  tokens: stored?.session.tokens ?? null,
  rememberMe: stored?.rememberMe ?? false,
  status: "idle",
  error: null,
  passwordResetStatus: "idle",
  passwordResetError: null,
};

export const authSliceName = "auth";

// thunk action types
export const loginActionType = "auth/login";
export const signUpActionType = "auth/signUp";
export const signInWithGoogleActionType = "auth/signInWithGoogle";
export const refreshSessionActionType = "auth/refreshSession";
export const loadCurrentUserActionType = "auth/loadCurrentUser";
export const logoutUserActionType = "auth/logoutUser";
export const sendPasswordResetEmailActionType = "auth/sendPasswordResetEmail";
export const confirmPasswordResetActionType = "auth/confirmPasswordReset";

// message used when a rejected thunk carries no error message
export const defaultErrorMessage = "Something went wrong. Please try again.";

// Written to the console when the backend couldn't be told about a sign-out.
export const logoutRequestWarning =
  "Couldn't end the session on the server. You're signed out on this device, but the server may keep the session open until it expires.";
