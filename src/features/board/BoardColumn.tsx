import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Task, TaskStatus } from "../../types";
import { TaskCard } from "./TaskCard";
import { STATUS_META } from "../../utils/constants";

export function BoardColumn({
  status,
  tasks,
  onOpen,
}: {
  status: TaskStatus;
  tasks: Task[];
  onOpen: (task: Task) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: `column-${status}` });
  const meta = STATUS_META.find((item) => item.id === status)!;
  return (
    <section
      ref={setNodeRef}
      className={`min-h-[520px] rounded-2xl border border-slate-200 bg-slate-100/70 p-3 transition dark:border-slate-800 dark:bg-slate-900/50 ${isOver ? "ring-2 ring-slate-300 dark:ring-slate-700" : ""}`}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">
            {meta.label}
          </h3>
        </div>
        <span className="grid h-6 min-w-6 place-items-center rounded-lg bg-white px-1.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800">
          {tasks.length}
        </span>
      </div>
      <SortableContext
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onOpen={onOpen} />
          ))}
        </div>
      </SortableContext>
      {tasks.length === 0 && (
        <div className="grid min-h-32 place-items-center rounded-xl border border-dashed border-slate-300 text-center text-[11px] font-medium text-slate-400 dark:border-slate-700">
          Drop a task here
        </div>
      )}
    </section>
  );
}
