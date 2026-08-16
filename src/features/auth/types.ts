import type { UserProfile } from "../../types";

export interface LoginPayload {
  username: string;
  password: string;
  expiresInMins?: number;
}

export interface LoginResponse extends UserProfile {
  accessToken: string;
  refreshToken: string;
}
