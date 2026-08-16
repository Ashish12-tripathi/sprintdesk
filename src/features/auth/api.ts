import { api } from "../../lib/api";
import type { UserProfile } from "../../types";
import type { LoginPayload, LoginResponse } from "./types";

export const loginUser = async (payload: LoginPayload) => {
  const { data } = await api.post<LoginResponse>("/auth/login", payload);
  return data;
};

export const getCurrentUser = async () => {
  const { data } = await api.get<UserProfile>("/auth/me");
  return data;
};
