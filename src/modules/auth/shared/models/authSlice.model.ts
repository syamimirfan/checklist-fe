import type { AuthTokens, AuthUser } from "./authApi.model";

export type RequestStatus = "idle" | "loading" | "succeeded" | "failed";

export interface AuthState {
  user: AuthUser | null;
  tokens: AuthTokens | null;
  rememberMe: boolean;
  status: RequestStatus;
  error: string | null;
  passwordResetStatus: RequestStatus;
  passwordResetError: string | null;
}

/* Why a request failed: the backend's message and its error code, plus its per-field messages (`{}` when there are none). */
export interface AuthFailure {
  message: string;
  /* The backend's error code, such as `invalid_reset_link` ("" when the request never got an answer) */
  code: string;
  fields: Record<string, string[]>;
  status: number;
}
