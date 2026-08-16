import { memo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Task } from "../../types";
import { Icon } from "../../components/layout/Icons";

const priorityStyle = {
  high: "bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400",
  medium: "bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400",
  low: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
};

export const TaskCard = memo(function TaskCard({
  task,
  onOpen,
}: {
  task: Task;
  onOpen: (task: Task) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <article
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onOpen(task)}
      className={`group cursor-grab rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing dark:border-slate-800 dark:bg-slate-900 ${isDragging ? "z-10 opacity-60 shadow-xl ring-2 ring-slate-300 dark:ring-slate-700" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="line-clamp-2 text-sm font-bold leading-5 text-slate-900 dark:text-white">
          {task.title}
        </h4>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(task);
          }}
          className="shrink-0 rounded-lg p-1 text-slate-300 opacity-0 transition group-hover:opacity-100 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          aria-label={`Open ${task.title}`}
        >
          <Icon name="dots" width={16} height={16} />
        </button>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <span
          className={`rounded-lg px-2 py-1 text-[10px] font-bold capitalize ${priorityStyle[task.priority]}`}
        >
          {task.priority}
        </span>
        <span className="text-[10px] font-medium text-slate-400">
          Due{" "}
          {new Date(task.dueDate).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
        <img
          src={task.assignee.image}
          alt=""
          className="h-6 w-6 rounded-full object-cover"
        />
        <span className="truncate text-[11px] font-semibold text-slate-500">
          {task.assignee.firstName} {task.assignee.lastName}
        </span>
        <span className="ml-auto text-[10px] text-slate-400">
          {task.comments.length} comments
        </span>
      </div>
    </article>
  );
});
