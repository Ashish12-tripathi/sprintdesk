import { publicApi } from "../../lib/api";
import { API_URLS } from "../../utils/constants";
import type { ApiPost } from "../../types";

export const fetchNotificationPosts = async () => {
  const { data } = await publicApi.get<ApiPost[]>(
    `${API_URLS.jsonPlaceholder}/posts?_limit=5`,
  );
  return data;
};
