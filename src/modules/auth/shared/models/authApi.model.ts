// This file defines the AuthUser interface, which represents the structure of an authenticated user object in the application. The interface includes three properties: id, email, and name, all of which are of type string. This interface can be used throughout the application to ensure consistent handling of authenticated user data.
export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

/* What the app keeps after signing in or up: the tokens for later calls */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  /* Seconds the access token lasts */
  expiresIn: number;
}

export interface AuthSession {
  user: AuthUser;
  tokens: AuthTokens;
}

/* The wire shape (snake_case) of a successful sign-up, login or refresh */
export interface AuthUserDto {
  id: string;
  email: string;
  name: string;
  email_verified: boolean;
}

export interface AuthTokensDto {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface AuthResultDto {
  user: AuthUserDto;
  tokens: AuthTokensDto;
}

/* The body of signup. */
export interface SignUpRequestDto {
  name: string;
  email: string;
  password: string;
}

/* The body of login */
export interface LoginRequestDto {
  email: string;
  password: string;
  remember_me: boolean;
}

/* The body of the Google sign-in: the ID token Google's button returned */
export interface GoogleSignInRequestDto {
  id_token: string;
  remember_me: boolean;
}

/* The body of refresh */
export interface RefreshRequestDto {
  refresh_token: string;
}

/* The body of forgot-password */
export interface ForgotPasswordRequestDto {
  email: string;
}

/* The body of reset-password: the token from the emailed link, and the new password */
export interface ResetPasswordRequestDto {
  token: string;
  new_password: string;
}

/* The body of the reset link check: the token from the emailed link */
export interface CheckResetLinkRequestDto {
  token: string;
}

/* The answer to the reset link check: how long the link can still be used */
export interface ResetLinkStatusDto {
  expires_in: number;
}

/* The body of verify-email: the token from the emailed link */
export interface VerifyEmailRequestDto {
  token: string;
}
