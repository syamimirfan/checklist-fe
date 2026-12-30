import type {
  AuthResultDto,
  AuthSession,
  AuthUser,
  AuthUserDto,
} from "./models/authApi.model";

export function toAuthUser(dto: AuthUserDto): AuthUser {
  return { id: dto.id, email: dto.email, name: dto.name };
}

export function toAuthSession(dto: AuthResultDto): AuthSession {
  return {
    user: { id: dto.user.id, email: dto.user.email, name: dto.user.name },
    tokens: {
      accessToken: dto.tokens.access_token,
      refreshToken: dto.tokens.refresh_token,
      expiresIn: dto.tokens.expires_in,
    },
  };
}
