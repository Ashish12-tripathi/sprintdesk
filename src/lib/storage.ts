const ACCESS_TOKEN_KEY = "sprintdesk_access_token";
const REFRESH_TOKEN_KEY = "sprintdesk_refresh_token";

export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN_KEY);
export const setRefreshToken = (token: string) =>
  localStorage.setItem(REFRESH_TOKEN_KEY, token);
export const clearRefreshToken = () =>
  localStorage.removeItem(REFRESH_TOKEN_KEY);

// The assignment asks for the access token to remain in memory. It is intentionally not persisted.
let accessToken: string | null = null;
export const getAccessToken = () => accessToken;
export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

export const clearAuthStorage = () => {
  clearRefreshToken();
  setAccessToken(null);
};

export const ACCESS_TOKEN_STORAGE_KEY = ACCESS_TOKEN_KEY;
