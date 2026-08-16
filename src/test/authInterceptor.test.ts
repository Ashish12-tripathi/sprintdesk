import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { api } from "../lib/api";
import {
  setAccessToken,
  setRefreshToken,
  clearAuthStorage,
  getAccessToken,
} from "../lib/storage";
import type { InternalAxiosRequestConfig } from "axios";

describe("auth interceptor", () => {
  const originalAdapter = api.defaults.adapter;

  beforeEach(() => {
    clearAuthStorage();
    setRefreshToken("refresh-token");
    setAccessToken("expired-token");
  });

  afterEach(() => {
    api.defaults.adapter = originalAdapter;
  });

  it("refreshes after 401 and retries the original request", async () => {
    let protectedCalls = 0;
    api.defaults.adapter = async (config: InternalAxiosRequestConfig) => {
      if (config.url === "/auth/refresh") {
        return {
          data: {
            accessToken: "new-access-token",
            refreshToken: "new-refresh-token",
          },
          status: 200,
          statusText: "OK",
          headers: {},
          config,
        };
      }

      protectedCalls += 1;
      if (protectedCalls === 1) {
        return Promise.reject({
          response: { status: 401 },
          config,
          isAxiosError: true,
        });
      }

      return {
        data: { id: 1 },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };
    };

    const response = await api.get("/auth/me");
    expect(response.status).toBe(200);
    expect(protectedCalls).toBe(2);
    expect(getAccessToken()).toBe("new-access-token");
  });
});
