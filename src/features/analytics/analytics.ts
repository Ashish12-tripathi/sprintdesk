import type { Task } from "../../types";

export const statusData = (tasks: Task[]) =>
  ["backlog", "in-progress", "review", "done"].map((status) => ({
    name:
      status === "in-progress"
        ? "In Progress"
        : status[0].toUpperCase() + status.slice(1),
    count: tasks.filter((task) => task.status === status).length,
  }));

export const priorityData = (tasks: Task[]) =>
  ["low", "medium", "high"].map((priority) => ({
    name: priority[0].toUpperCase() + priority.slice(1),
    count: tasks.filter((task) => task.priority === priority).length,
  }));

export const priorityByStatus = (tasks: Task[]) => {
  const statuses = ["backlog", "in-progress", "review", "done"] as const;
  return statuses.map((status) => ({
    name:
      status === "in-progress"
        ? "Progress"
        : status[0].toUpperCase() + status.slice(1),
    High: tasks.filter((t) => t.status === status && t.priority === "high")
      .length,
    Medium: tasks.filter((t) => t.status === status && t.priority === "medium")
      .length,
    Low: tasks.filter((t) => t.status === status && t.priority === "low")
      .length,
  }));
};

export const velocityData = (tasks: Task[]) =>
  [1, 2, 3].map((sprint) => ({
    name: `Sprint ${sprint}`,
    completed: tasks.filter(
      (task) => task.sprint === sprint && task.status === "done",
    ).length,
  }));

export const completionTrend = (tasks: Task[]) => {
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date;
  });
  return days.map((date) => {
    const key = date.toISOString().slice(0, 10);
    return {
      name: date.toLocaleDateString(undefined, { weekday: "short" }),
      completed: tasks.filter((task) => task.completedAt?.slice(0, 10) === key)
        .length,
    };
  });
};
