import type { Priority, TaskStatus } from "../types";

export const STATUS_META: Array<{
  id: TaskStatus;
  label: string;
  dot: string;
}> = [
  { id: "backlog", label: "Backlog", dot: "bg-slate-400" },
  { id: "in-progress", label: "In Progress", dot: "bg-blue-500" },
  { id: "review", label: "Review", dot: "bg-amber-500" },
  { id: "done", label: "Done", dot: "bg-emerald-500" },
];

export const PRIORITY_META: Array<{ id: Priority; label: string }> = [
  { id: "high", label: "High" },
  { id: "medium", label: "Medium" },
  { id: "low", label: "Low" },
];

export const API_URLS = {
  dummy: import.meta.env.VITE_DUMMYJSON_URL || "https://dummyjson.com",
  jsonPlaceholder:
    import.meta.env.VITE_JSONPLACEHOLDER_URL ||
    "https://jsonplaceholder.typicode.com",
};

export const POLLING_INTERVAL = Number(
  import.meta.env.VITE_POLLING_INTERVAL || 15000,
);

export const DEMO_USERS = [
  {
    id: 1,
    firstName: "Emily",
    lastName: "Johnson",
    username: "emilys",
    email: "emily.johnson@x.dummyjson.com",
    image: "https://dummyjson.com/icon/emilys/128",
  },
  {
    id: 2,
    firstName: "Michael",
    lastName: "Williams",
    username: "michaelw",
    email: "michael.williams@x.dummyjson.com",
    image: "https://dummyjson.com/icon/michaelw/128",
  },
  {
    id: 3,
    firstName: "Sophia",
    lastName: "Brown",
    username: "sophiab",
    email: "sophia.brown@x.dummyjson.com",
    image: "https://dummyjson.com/icon/sophiab/128",
  },
  {
    id: 4,
    firstName: "James",
    lastName: "Davis",
    username: "jamesd",
    email: "james.davis@x.dummyjson.com",
    image: "https://dummyjson.com/icon/jamesd/128",
  },
];
