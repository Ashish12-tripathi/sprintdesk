import { useEffect } from "react";
import { fetchNotificationPosts } from "./api";
import { useNotificationStore } from "./notificationStore";
import { POLLING_INTERVAL } from "../../utils/constants";
import { useToast } from "../../hooks/useToast";
import { Button } from "../../components/ui/Button";

export function NotificationPanel({ onClose }: { onClose: () => void }) {
  const {
    notifications,
    addNotifications,
    markRead,
    markAllRead,
    initialized,
    setInitialized,
  } = useNotificationStore();
  const toast = useToast();

  useEffect(() => {
    let timer: number | undefined;
    let active = true;

    const poll = async () => {
      if (document.hidden) return;
      try {
        const posts = await fetchNotificationPosts();
        const items = posts.map((post) => ({
          id: post.id,
          title: post.title,
          body: post.body,
          createdAt: new Date().toISOString(),
          read: false,
        }));
        const known = new Set(
          useNotificationStore.getState().notifications.map((n) => n.id),
        );
        const fresh = items.filter((item) => !known.has(item.id));
        if (fresh.length) {
          addNotifications(fresh);
          if (initialized)
            toast.show({
              title: "New notifications",
              message: `${fresh.length} new update${fresh.length > 1 ? "s" : ""} arrived.`,
              type: "info",
            });
        }
        setInitialized(true);
      } catch {
        // Polling is intentionally non-blocking; the next interval retries.
      }
    };

    const schedule = () => {
      if (active)
        timer = window.setTimeout(async () => {
          await poll();
          schedule();
        }, POLLING_INTERVAL);
    };
    const visibility = () => {
      if (!document.hidden) {
        poll();
        schedule();
      } else if (timer) window.clearTimeout(timer);
    };

    poll();
    schedule();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      active = false;
      if (timer) window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [addNotifications, initialized, setInitialized, toast]);

  return (
    <div className="absolute right-0 top-12 z-50 w-[min(390px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-800">
        <div>
          <h3 className="text-sm font-bold">Notifications</h3>
          <p className="text-[11px] text-slate-400">
            Polling every {Math.round(POLLING_INTERVAL / 1000)} seconds
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={markAllRead}>
          Mark all read
        </Button>
      </div>
      <div className="max-h-[430px] overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">
            No notifications yet.
          </div>
        ) : (
          notifications.map((item) => (
            <button
              key={item.id}
              onClick={() => markRead(item.id)}
              className={`w-full border-b border-slate-100 p-4 text-left transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60 ${item.read ? "" : "bg-slate-50/80 dark:bg-slate-800/30"}`}
            >
              <div className="flex gap-3">
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.read ? "bg-slate-200 dark:bg-slate-700" : "bg-blue-500"}`}
                />
                <div className="min-w-0">
                  <p className="line-clamp-1 text-xs font-bold capitalize">
                    {item.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-slate-500">
                    {item.body}
                  </p>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
      <div className="border-t border-slate-200 p-3 text-center dark:border-slate-800">
        <button
          onClick={onClose}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          Close
        </button>
      </div>
    </div>
  );
}
