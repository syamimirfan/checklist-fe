import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
  type SerializedError,
} from "@reduxjs/toolkit";
import { ApiError } from "../../../shared/api";
import {
  fetchMeRequest,
  googleSignInRequest,
  loginRequest,
  logoutRequest,
  refreshRequest,
  requestPasswordReset,
  resetPassword,
  signUpRequest,
} from "./authApi";
import {
  authSliceName,
  confirmPasswordResetActionType,
  defaultErrorMessage,
  initialState,
  loadCurrentUserActionType,
  loginActionType,
  logoutRequestWarning,
  logoutUserActionType,
  refreshSessionActionType,
  sendPasswordResetEmailActionType,
  signInWithGoogleActionType,
  signUpActionType,
} from "./constants/authSlice.const";
import type { AuthSession, AuthUser } from "./models/authApi.model";
import type { AuthFailure, AuthState } from "./models/authSlice.model";

// A rejected thunk's `action.error` is a plain SerializedError object, not an Error
// instance, so `instanceof Error` would always be false and hide the real message.
function errorMessage(error: SerializedError): string {
  return error.message || defaultErrorMessage;
}

/** What a failure carries when what was thrown isn't even an Error. */
const unexpectedFailure: AuthFailure = {
  message: defaultErrorMessage,
  code: "",
  fields: {},
  status: 0,
};

/** An `ApiError` keeps the backend's code, per-field messages and status; any other Error has just its message. */
function toAuthFailure(error: Error): AuthFailure {
  return error instanceof ApiError
    ? {
        message: error.message,
        code: error.code,
        fields: error.fields,
        status: error.status,
      }
    : { message: error.message, code: "", fields: {}, status: 0 };
}

/** What the reset page shows: every complaint about the new password in one line, or else the backend's message. */
function resetErrorMessage(failure: AuthFailure): string {
  return failure.fields.new_password?.join(" ") ?? failure.message;
}

// `rejectWithValue` below keeps `fields`; a thrown ApiError would lose them when Redux serializes it.
export const login = createAsyncThunk<
  AuthSession,
  { email: string; password: string; rememberMe: boolean },
  { rejectValue: AuthFailure }
>(loginActionType, async (args, { rejectWithValue }) => {
  try {
    return await loginRequest(args.email, args.password, args.rememberMe);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? toAuthFailure(error) : unexpectedFailure,
    );
  }
});

/** Signs in with the ID token Google's button gave us. The first time, the backend also creates the account. */
export const signInWithGoogle = createAsyncThunk<
  AuthSession,
  { idToken: string; rememberMe: boolean },
  { rejectValue: AuthFailure }
>(signInWithGoogleActionType, async (args, { rejectWithValue }) => {
  try {
    return await googleSignInRequest(args.idToken, args.rememberMe);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? toAuthFailure(error) : unexpectedFailure,
    );
  }
});

export const signUp = createAsyncThunk<
  AuthSession,
  { name: string; email: string; password: string },
  { rejectValue: AuthFailure }
>(signUpActionType, async (args, { rejectWithValue }) => {
  try {
    return await signUpRequest(args.name, args.email, args.password);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? toAuthFailure(error) : unexpectedFailure,
    );
  }
});

/**
 * Trades the refresh token for a new pair (the access token lasts 15 minutes). The HTTP client
 * calls this through `app/session.ts` whenever a request finds the access token expired.
 * If the backend says the session is over (401), this signs out here too.
 */
export const refreshSession = createAsyncThunk<
  AuthSession,
  void,
  { state: { auth: AuthState }; rejectValue: AuthFailure }
>(
  refreshSessionActionType,
  async (_arg, { getState, dispatch, rejectWithValue }) => {
    const tokens = getState().auth.tokens;
    if (!tokens) return rejectWithValue(unexpectedFailure);
    try {
      return await refreshRequest(tokens.refreshToken);
    } catch (error) {
      const failure =
        error instanceof Error ? toAuthFailure(error) : unexpectedFailure;
      // Only a definite "no" ends the session: a network error says nothing about it.
      if (failure.status === 401) dispatch(logout());
      return rejectWithValue(failure);
    }
  },
);

/** Asks the backend who the signed-in user is: confirms a restored session is alive, and refreshes the name and email. */
export const loadCurrentUser = createAsyncThunk<
  AuthUser,
  void,
  { rejectValue: AuthFailure }
>(loadCurrentUserActionType, async (_arg, { rejectWithValue }) => {
  try {
    return await fetchMeRequest();
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? toAuthFailure(error) : unexpectedFailure,
    );
  }
});

/** Ends the session on the backend, then here. It signs out here even if the backend can't be reached. */
export const logoutUser = createAsyncThunk<void, void>(
  logoutUserActionType,
  async (_arg, { dispatch }) => {
    try {
      await logoutRequest();
    } catch (error) {
      // Either way this device is signed out. A 401 only means the session was already gone, so
      // there is nothing to report; anything else (offline, server error) may leave it open on the backend.
      if (!(error instanceof ApiError && error.status === 401)) {
        console.warn(logoutRequestWarning, error);
      }
    }
    dispatch(logout());
  },
);

/** Asks for a reset link by email. The backend answers the same whether or not the address has an account. */
export const sendPasswordResetEmail = createAsyncThunk<
  void,
  string,
  { rejectValue: AuthFailure }
>(sendPasswordResetEmailActionType, async (email, { rejectWithValue }) => {
  try {
    await requestPasswordReset(email);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? toAuthFailure(error) : unexpectedFailure,
    );
  }
});

/** Sets the new password with the token from the emailed link. */
export const confirmPasswordReset = createAsyncThunk<
  void,
  { token: string; newPassword: string },
  { state: { auth: AuthState }; rejectValue: AuthFailure }
>(
  confirmPasswordResetActionType,
  async (args, { getState, dispatch, rejectWithValue }) => {
    try {
      await resetPassword(args.token, args.newPassword);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? toAuthFailure(error) : unexpectedFailure,
      );
    }
    // The backend ended every session of this account, including one signed in on this device.
    if (getState().auth.tokens) dispatch(logout());
  },
);

const authSlice = createSlice({
  name: authSliceName,
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.tokens = null;
      state.rememberMe = false;
      state.status = "idle";
      state.error = null;
    },
    clearAuthError(state) {
      state.error = null;
    },
    resetPasswordResetStatus(state) {
      state.passwordResetStatus = "idle";
      state.passwordResetError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.tokens = action.payload.tokens;
        state.rememberMe = action.meta.arg.rememberMe; // decides where the session is saved
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        // The login form has no per-field errors, so every failure goes in the banner.
        state.error = action.payload?.message ?? errorMessage(action.error);
      })
      .addCase(signInWithGoogle.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signInWithGoogle.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.tokens = action.payload.tokens;
        state.rememberMe = action.meta.arg.rememberMe; // decides where the session is saved
      })
      .addCase(signInWithGoogle.rejected, (state, action) => {
        state.status = "failed";
        // Google has no per-field errors, so every failure goes in the banner.
        state.error = action.payload?.message ?? errorMessage(action.error);
      })
      .addCase(signUp.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(
        signUp.fulfilled,
        (state, action: PayloadAction<AuthSession>) => {
          state.status = "succeeded";
          state.user = action.payload.user;
          state.tokens = action.payload.tokens;
          state.rememberMe = false; // sign-up starts a normal (one-day) session
        },
      )
      .addCase(signUp.rejected, (state, action) => {
        state.status = "failed";
        const failure = action.payload;
        // Field errors show under their inputs; only a failure with none gets the banner.
        state.error =
          failure && Object.keys(failure.fields).length > 0
            ? null
            : (failure?.message ?? errorMessage(action.error));
      })
      .addCase(
        refreshSession.fulfilled,
        (state, action: PayloadAction<AuthSession>) => {
          // Only if still signed in: a sign-out that happened meanwhile must not be undone.
          if (!state.tokens) return;
          state.user = action.payload.user;
          state.tokens = action.payload.tokens;
        },
      )
      .addCase(
        loadCurrentUser.fulfilled,
        (state, action: PayloadAction<AuthUser>) => {
          if (!state.tokens) return;
          state.user = action.payload;
        },
      )
      .addCase(sendPasswordResetEmail.pending, (state) => {
        state.passwordResetStatus = "loading";
        state.passwordResetError = null;
      })
      .addCase(sendPasswordResetEmail.fulfilled, (state) => {
        state.passwordResetStatus = "succeeded";
      })
      .addCase(sendPasswordResetEmail.rejected, (state, action) => {
        state.passwordResetStatus = "failed";
        state.passwordResetError =
          action.payload?.message ?? errorMessage(action.error);
      })
      .addCase(confirmPasswordReset.pending, (state) => {
        state.passwordResetStatus = "loading";
        state.passwordResetError = null;
      })
      .addCase(confirmPasswordReset.fulfilled, (state) => {
        state.passwordResetStatus = "succeeded";
      })
      .addCase(confirmPasswordReset.rejected, (state, action) => {
        state.passwordResetStatus = "failed";
        state.passwordResetError = action.payload
          ? resetErrorMessage(action.payload)
          : errorMessage(action.error);
      });
  },
});

export const { logout, clearAuthError, resetPasswordResetStatus } =
  authSlice.actions;
export default authSlice.reducer;
