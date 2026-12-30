import { http } from "../../../shared/api";
import type {
  AuthResultDto,
  AuthSession,
  AuthUser,
  AuthUserDto,
  CheckResetLinkRequestDto,
  ForgotPasswordRequestDto,
  GoogleSignInRequestDto,
  LoginRequestDto,
  RefreshRequestDto,
  ResetLinkStatusDto,
  ResetPasswordRequestDto,
  SignUpRequestDto,
  VerifyEmailRequestDto,
} from "./models/authApi.model";
import { AUTH_URL } from "./constants/authApi.const";
import { toAuthSession, toAuthUser } from "./authMapper";

export async function loginRequest(
  email: string,
  password: string,
  rememberMe: boolean,
): Promise<AuthSession> {
  const dto = await http.post<AuthResultDto, LoginRequestDto>(AUTH_URL.LOGIN, {
    email,
    password,
    remember_me: rememberMe,
  });
  return toAuthSession(dto);
}

export async function signUpRequest(
  name: string,
  email: string,
  password: string,
): Promise<AuthSession> {
  const dto = await http.post<AuthResultDto, SignUpRequestDto>(
    AUTH_URL.SIGN_UP,
    {
      name,
      email,
      password,
    },
  );
  return toAuthSession(dto);
}

/* Signs in with the ID token Google's button returned. The first time, the backend also creates the account */
export async function googleSignInRequest(
  idToken: string,
  rememberMe: boolean,
): Promise<AuthSession> {
  const dto = await http.post<AuthResultDto, GoogleSignInRequestDto>(
    AUTH_URL.GOOGLE,
    { id_token: idToken, remember_me: rememberMe },
  );
  return toAuthSession(dto);
}

/* Trades the refresh token for a new pair. It works only once, so the caller must keep the new one */
export async function refreshRequest(
  refreshToken: string,
): Promise<AuthSession> {
  const dto = await http.post<AuthResultDto, RefreshRequestDto>(
    AUTH_URL.REFRESH,
    { refresh_token: refreshToken },
  );
  return toAuthSession(dto);
}

/* Asks the backend who the signed-in user is. Needs the access token, which the HTTP client adds and renews */
export async function fetchMeRequest(): Promise<AuthUser> {
  const dto = await http.get<AuthUserDto>(AUTH_URL.ME, { authenticated: true });
  return toAuthUser(dto);
}

/* Ends this device's session on the backend (it answers 204) */
export async function logoutRequest(): Promise<void> {
  await http.postNoContent(AUTH_URL.LOGOUT, { authenticated: true });
}

/* Asks the backend to email a reset link. It answers 204 whether or not the address has an account */
export async function requestPasswordReset(email: string): Promise<void> {
  await http.postBodyNoContent<ForgotPasswordRequestDto>(
    AUTH_URL.FORGOT_PASSWORD,
    { email },
  );
}

/* Sets a new password with the token from the emailed link. The link works once, and the backend signs the account out everywhere */
export async function resetPassword(
  token: string,
  newPassword: string,
): Promise<void> {
  await http.postBodyNoContent<ResetPasswordRequestDto>(
    AUTH_URL.RESET_PASSWORD,
    { token, new_password: newPassword },
  );
}

/* Asks whether a reset link can still be used. Returns the seconds it has left, or throws `invalid_reset_link`. Uses nothing up */
export async function checkResetLinkRequest(token: string): Promise<number> {
  const dto = await http.post<ResetLinkStatusDto, CheckResetLinkRequestDto>(
    AUTH_URL.CHECK_RESET_LINK,
    { token },
  );
  return dto.expires_in;
}

/* Confirms the email address with the token from the verification email. The link works once */
export async function verifyEmailRequest(token: string): Promise<void> {
  await http.postBodyNoContent<VerifyEmailRequestDto>(AUTH_URL.VERIFY_EMAIL, {
    token,
  });
}
