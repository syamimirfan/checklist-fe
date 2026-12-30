import { apiBaseUrl } from "../config/env";
import { ApiError } from "./ApiError";
import {
  httpErrorCode,
  missingBaseUrlError,
  networkError,
  networkErrorCode,
  statusMessages,
  unexpectedError,
} from "./constants/api.const";
import type {
  ApiErrorBody,
  HttpMethod,
  RequestOptions,
  SessionProvider,
} from "./models/api.model";
import { getSessionProvider } from "./sessionProvider";

/**
 * The renewal happening right now, if any. A refresh token works only once, so two requests that
 * both find the access token expired must share one renewal instead of each spending the same token.
 */
let renewing: Promise<string | null> | null = null;

function renewOnce(session: SessionProvider): Promise<string | null> {
  renewing ??= session.renewAccessToken().finally(() => {
    renewing = null;
  });
  return renewing;
}

async function send(
  method: HttpMethod,
  path: string,
  body: object | undefined,
  signal: AbortSignal | undefined,
  accessToken: string | null,
): Promise<Response> {
  const headers: Record<string, string> = { Accept: "application/json" };
  // Only a request that sends JSON says so (this also makes the browser send a CORS preflight first).
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  try {
    return await fetch(`${apiBaseUrl}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    // A cancelled request is not a failure: let the caller recognise and ignore it.
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new ApiError({
      status: 0,
      code: networkErrorCode,
      message: networkError,
    });
  }
}

/** Sends the request and returns the successful response; every failure is thrown as an `ApiError`. */
async function execute(
  method: HttpMethod,
  path: string,
  body: object | undefined,
  { signal, authenticated = false }: RequestOptions = {},
): Promise<Response> {
  if (!apiBaseUrl) {
    throw new Error(missingBaseUrlError);
  }

  const session = authenticated ? getSessionProvider() : null;
  const usedToken = session?.getAccessToken() ?? null;
  let response = await send(method, path, body, signal, usedToken);

  if (response.status === 401 && session) {
    // The access token has expired. Renew it (or pick up the one another request just renewed)
    // and try once more; a second 401 is a real failure.
    const current = session.getAccessToken();
    const renewed =
      current && current !== usedToken ? current : await renewOnce(session);
    if (renewed) response = await send(method, path, body, signal, renewed);
  }

  if (!response.ok) {
    throw await toApiError(response);
  }
  return response;
}

async function request<T>(
  method: HttpMethod,
  path: string,
  body?: object,
  options?: RequestOptions,
): Promise<T> {
  const response = await execute(method, path, body, options);
  return (await response.json()) as T;
}

/** Reads the backend's `{ error: { code, message, fields } }` body, falling back to a generic error. */
async function toApiError(response: Response): Promise<ApiError> {
  try {
    const { error } = (await response.json()) as Partial<ApiErrorBody>;
    if (error) {
      return new ApiError({
        status: response.status,
        code: error.code,
        message: error.message,
        fields: error.fields,
      });
    }
  } catch {
    // The body wasn't JSON (e.g. an HTML error page from a proxy).
  }
  return new ApiError({
    status: response.status,
    code: httpErrorCode,
    message: statusMessages[response.status] ?? unexpectedError,
  });
}

export const http = {
  get: <T>(path: string, options?: RequestOptions) =>
    request<T>("GET", path, undefined, options),

  /* TResponse: the response body, TBody: the request body */
  post: <TResponse, TBody extends object = object>(
    path: string,
    body: TBody,
    options?: RequestOptions,
  ) => request<TResponse>("POST", path, body, options),

  /** For endpoints that answer 204 No Content, so there is no body to read. */
  postNoContent: async (
    path: string,
    options?: RequestOptions,
  ): Promise<void> => {
    await execute("POST", path, undefined, options);
  },

  /** For endpoints that take a body but still answer 204 No Content (forgot-password, reset-password). */
  postBodyNoContent: async <TBody extends object>(
    path: string,
    body: TBody,
    options?: RequestOptions,
  ): Promise<void> => {
    await execute("POST", path, body, options);
  },
};
