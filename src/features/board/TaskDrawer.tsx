import { useEffect, useState } from "react";
import { Drawer } from "../../components/ui/Drawer";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import type { Task, TaskStatus } from "../../types";
import { DEMO_USERS, STATUS_META } from "../../utils/constants";
import { useBoardStore } from "./boardStore";
import { useAuthStore } from "../auth/authStore";
import { useToast } from "../../hooks/useToast";

export function TaskDrawer({
  taskId,
  onClose,
}: {
  taskId: number | null;
  onClose: () => void;
}) {
  const task = useBoardStore((s) =>
    taskId === null ? null : s.tasks.find((item) => item.id === taskId) || null,
  );
  const updateTask = useBoardStore((s) => s.updateTask);
  const addComment = useBoardStore((s) => s.addComment);
  const deleteTask = useBoardStore((s) => s.deleteTask);
  const user = useAuthStore((s) => s.user);
  const toast = useToast();
  const [comment, setComment] = useState("");
  const [draft, setDraft] = useState<Task | null>(task);
  useEffect(() => {
    if (task) setDraft(task);
  }, [task]);

  if (!task || !draft) return null;
  const save = () => {
    updateTask(task.id, {
      title: draft.title,
      description: draft.description,
      priority: draft.priority,
      status: draft.status,
      dueDate: draft.dueDate,
      assignee: draft.assignee,
    });
    toast.show({
      title: "Task updated",
      message: "Your changes were saved locally.",
      type: "success",
    });
  };
  const remove = () => {
    if (window.confirm("Delete this task? This cannot be undone.")) {
      deleteTask(task.id);
      toast.show({
        title: "Task deleted",
        message: "The task was removed from the board.",
        type: "info",
      });
      onClose();
    }
  };
  const submitComment = () => {
    if (!comment.trim()) return;
    addComment(task.id, {
      id: crypto.randomUUID(),
      author: user?.firstName || "You",
      text: comment.trim(),
      createdAt: new Date().toISOString(),
    });
    setComment("");
  };

  return (
    <Drawer open title={task.title} onClose={onClose}>
      <div className="space-y-6">
        <Input
          label="Task title"
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        />
        <label className="block space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Description</span>
          <textarea
            value={draft.description}
            onChange={(e) =>
              setDraft({ ...draft, description: e.target.value })
            }
            className="min-h-32 w-full resize-y rounded-xl border border-slate-200 bg-white p-3.5 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Status"
            value={draft.status}
            onChange={(e) =>
              setDraft({ ...draft, status: e.target.value as TaskStatus })
            }
          >
            {STATUS_META.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </Select>
          <Select
            label="Priority"
            value={draft.priority}
            onChange={(e) =>
              setDraft({
                ...draft,
                priority: e.target.value as Task["priority"],
              })
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
          <Select
            label="Assignee"
            value={draft.assignee.id}
            onChange={(e) =>
              setDraft({
                ...draft,
                assignee: DEMO_USERS.find(
                  (u) => u.id === Number(e.target.value),
                )!,
              })
            }
          >
            {DEMO_USERS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.firstName} {u.lastName}
              </option>
            ))}
          </Select>
          <Input
            label="Due date"
            type="date"
            value={draft.dueDate}
            onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
          />
        </div>
        <div className="flex gap-2">
          <Button onClick={save}>Save changes</Button>
          <Button variant="danger" onClick={remove}>
            Delete task
          </Button>
        </div>
        <div className="border-t border-slate-200 pt-6 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold">Comments</h3>
              <p className="text-[11px] text-slate-400">
                Keep implementation context close to the task.
              </p>
            </div>
            <span className="text-xs text-slate-400">
              {task.comments.length}
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {task.comments.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900"
              >
                <div className="flex justify-between gap-3">
                  <p className="text-xs font-bold">{item.author}</p>
                  <p className="text-[10px] text-slate-400">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.text}
                </p>
              </div>
            ))}
            {task.comments.length === 0 && (
              <p className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-400 dark:border-slate-800">
                No comments yet.
              </p>
            )}
          </div>
          <div className="mt-4 flex gap-2">
            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitComment()}
              placeholder="Write a comment…"
              className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-slate-400 dark:border-slate-700 dark:bg-slate-900"
            />
            <Button size="sm" onClick={submitComment}>
              Add
            </Button>
          </div>
        </div>
      </div>
    </Drawer>
  );
}
