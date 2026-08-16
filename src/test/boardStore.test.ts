import { describe, expect, it, beforeEach } from "vitest";
import { useBoardStore } from "../features/board/boardStore";
import type { Task } from "../types";

const task = (id: number, status: Task["status"] = "backlog"): Task => ({
  id,
  title: `Task ${id}`,
  description: "Test",
  status,
  priority: "medium",
  assignee: {
    id: 1,
    username: "emilys",
    email: "test@example.com",
    firstName: "Emily",
    lastName: "Johnson",
  },
  dueDate: "2026-08-20",
  comments: [],
  createdAt: new Date().toISOString(),
  sprint: 1,
});

describe("board store", () => {
  beforeEach(() => useBoardStore.setState({ tasks: [], initialized: false }));
  it("adds a task", () => {
    useBoardStore.getState().addTask(task(1));
    expect(useBoardStore.getState().tasks).toHaveLength(1);
  });
  it("moves a task between columns", () => {
    useBoardStore.getState().setTasks([task(1)]);
    useBoardStore.getState().moveTask(1, "done", 0);
    expect(useBoardStore.getState().tasks[0].status).toBe("done");
  });
  it("deletes a task", () => {
    useBoardStore.getState().setTasks([task(1), task(2)]);
    useBoardStore.getState().deleteTask(1);
    expect(useBoardStore.getState().tasks.map((t) => t.id)).toEqual([2]);
  });
});
