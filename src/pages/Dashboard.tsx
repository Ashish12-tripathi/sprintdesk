import { Link } from "react-router-dom";
import { useMemo } from "react";
import { useBoardStore } from "../features/board/boardStore";
import { STATUS_META } from "../utils/constants";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/layout/Icons";

export function Dashboard() {
  const tasks = useBoardStore((s) => s.tasks);
  const stats = useMemo(
    () =>
      STATUS_META.map((status) => ({
        ...status,
        count: tasks.filter((task) => task.status === status.id).length,
      })),
    [tasks],
  );
  const done = tasks.filter((task) => task.status === "done").length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const highPriority = tasks.filter(
    (task) => task.priority === "high" && task.status !== "done",
  ).length;

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-soft sm:p-8">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/60">
              <Icon name="spark" width={14} height={14} /> Sprint 03 · Active
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
              Keep the sprint moving.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/50">
              A concise view of workload, progress, and the tasks that need
              attention today.
            </p>
          </div>
          <Link to="/board">
            <Button variant="secondary">
              Open sprint board <span>→</span>
            </Button>
          </Link>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <span className={`h-2.5 w-2.5 rounded-full ${stat.dot}`} />
              <span className="text-xs text-slate-400">Tasks</span>
            </div>
            <p className="mt-6 text-3xl font-black tracking-tight">
              {stat.count}
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-500">
              {stat.label}
            </p>
          </div>
        ))}
      </section>
      <section className="grid gap-5 lg:grid-cols-[1.4fr_.6fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">Sprint progress</h3>
              <p className="mt-1 text-xs text-slate-400">
                Completed work across the active sprint
              </p>
            </div>
            <span className="text-2xl font-black">{progress}%</span>
          </div>
          <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-slate-950 transition-all dark:bg-white"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-4 flex justify-between text-xs text-slate-400">
            <span>{done} completed</span>
            <span>{tasks.length - done} remaining</span>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Needs attention
          </p>
          <p className="mt-3 text-3xl font-black">{highPriority}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            High-priority tasks still open.
          </p>
          <Link
            to="/board"
            className="mt-5 inline-block text-xs font-bold text-slate-950 underline underline-offset-4 dark:text-white"
          >
            Review tasks →
          </Link>
        </div>
      </section>
    </div>
  );
}
