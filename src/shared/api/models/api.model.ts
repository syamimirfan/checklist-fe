/* API Method */
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/** The error body every checklist-be endpoint returns (see `apps/core/exception_handler.py`). */
export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    /** Only filled for validation errors: field name -> its messages. */
    fields: Record<string, string[]>;
  };
}

export interface ApiErrorInit {
  /** HTTP status, or 0 when the server could not be reached at all. */
  status: number;
  code: string;
  message: string;
  fields?: Record<string, string[]>;
}

export interface RequestOptions {
  /** Lets the caller cancel the request (e.g. when a component unmounts). */
  signal?: AbortSignal;
  /* Sends the signed-in user's access token, and renews it once if the backend answers 401 */
  authenticated?: boolean;
}

/* What the HTTP client needs from whoever owns the signed-in session (set once at startup) */
export interface SessionProvider {
  /* The current access token, or null when nobody is signed in */
  getAccessToken: () => string | null;
  /* Gets a new access token with the refresh token: resolves to it, or to null when that wasn't possible */
  renewAccessToken: () => Promise<string | null>;
}
