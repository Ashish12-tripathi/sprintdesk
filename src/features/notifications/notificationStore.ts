import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { NotificationItem } from "../../types";

interface NotificationState {
  notifications: NotificationItem[];
  initialized: boolean;
  addNotifications: (items: NotificationItem[]) => void;
  markRead: (id: number) => void;
  markAllRead: () => void;
  setInitialized: (value: boolean) => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set) => ({
      notifications: [],
      initialized: false,
      addNotifications: (items) =>
        set((state) => {
          const known = new Set(state.notifications.map((item) => item.id));
          const fresh = items.filter((item) => !known.has(item.id));
          return {
            notifications: [...fresh, ...state.notifications].slice(0, 20),
          };
        }),
      markRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((item) =>
            item.id === id ? { ...item, read: true } : item,
          ),
        })),
      markAllRead: () =>
        set((state) => ({
          notifications: state.notifications.map((item) => ({
            ...item,
            read: true,
          })),
        })),
      setInitialized: (value) => set({ initialized: value }),
    }),
    { name: "sprintdesk-notifications-v1" },
  ),
);
