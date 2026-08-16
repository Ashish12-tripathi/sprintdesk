import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Comment, Priority, Task, TaskStatus } from "../../types";

interface BoardState {
  tasks: Task[];
  initialized: boolean;
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  deleteTask: (id: number) => void;
  updateTask: (id: number, updates: Partial<Task>) => void;
  addComment: (taskId: number, comment: Comment) => void;
  moveTask: (id: number, status: TaskStatus, newIndex: number) => void;
  reorderTask: (activeId: number, overId: number) => void;
}

const sortByColumn = (tasks: Task[]) => {
  const order: Record<TaskStatus, number> = {
    backlog: 0,
    "in-progress": 1,
    review: 2,
    done: 3,
  };
  return [...tasks].sort((a, b) => order[a.status] - order[b.status]);
};

export const useBoardStore = create<BoardState>()(
  persist(
    (set) => ({
      tasks: [],
      initialized: false,

      setTasks: (tasks) =>
        set({ tasks: sortByColumn(tasks), initialized: true }),
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task,
          ),
        })),
      addComment: (taskId, comment) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId
              ? { ...task, comments: [...task.comments, comment] }
              : task,
          ),
        })),
      moveTask: (id, status, newIndex) =>
        set((state) => {
          const task = state.tasks.find((item) => item.id === id);
          if (!task) return state;

          const remaining = state.tasks.filter((item) => item.id !== id);
          const destination = remaining.filter(
            (item) => item.status === status,
          );
          const before = remaining.filter((item) => item.status !== status);
          const nextTask = {
            ...task,
            status,
            completedAt:
              status === "done" ? new Date().toISOString() : undefined,
          };
          destination.splice(
            Math.max(0, Math.min(newIndex, destination.length)),
            0,
            nextTask,
          );

          return { tasks: [...before, ...destination] };
        }),
      reorderTask: (activeId, overId) =>
        set((state) => {
          const activeIndex = state.tasks.findIndex(
            (task) => task.id === activeId,
          );
          const overIndex = state.tasks.findIndex((task) => task.id === overId);
          if (activeIndex < 0 || overIndex < 0) return state;
          const copy = [...state.tasks];
          const [item] = copy.splice(activeIndex, 1);
          copy.splice(overIndex, 0, item);
          return { tasks: copy };
        }),
    }),
    { name: "sprintdesk-board-v1" },
  ),
);

export const createTask = (
  title: string,
  priority: Priority,
  assignee: Task["assignee"],
  dueDate: string,
): Task => ({
  id: Date.now(),
  title,
  description: "New task created locally in SprintDesk.",
  status: "backlog",
  priority,
  assignee,
  dueDate,
  comments: [],
  createdAt: new Date().toISOString(),
  sprint: 3,
});
