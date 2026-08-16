import { useEffect, useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import { useQuery } from "@tanstack/react-query";
import { fetchBoardTasks } from "../features/board/api";
import { useBoardStore } from "../features/board/boardStore";
import { BoardColumn } from "../features/board/BoardColumn";
import { TaskDrawer } from "../features/board/TaskDrawer";
import { AddTaskModal } from "../features/board/AddTaskModal";
import { STATUS_META } from "../utils/constants";
import type { Task, TaskStatus } from "../types";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/layout/Icons";
import { Skeleton } from "../components/ui/Skeleton";

export function Board() {
  const { tasks, initialized, setTasks, moveTask, reorderTask } =
    useBoardStore();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["board-tasks"],
    queryFn: fetchBoardTasks,
    staleTime: Infinity,
  });
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [activeId, setActiveId] = useState<number | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  useEffect(() => {
    if (!initialized && data) setTasks(data);
  }, [data, initialized, setTasks]);
  const visibleTasks = initialized ? tasks : data || [];
  const activeTask = visibleTasks.find((task) => task.id === activeId);
  const columns = useMemo(
    () =>
      STATUS_META.map((status) => ({
        ...status,
        tasks: visibleTasks.filter((task) => task.status === status.id),
      })),
    [visibleTasks],
  );

  const handleDragStart = ({ active }: { active: { id: string | number } }) =>
    setActiveId(Number(active.id));
  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return;
    const activeTaskNow = useBoardStore
      .getState()
      .tasks.find((task) => task.id === Number(active.id));
    if (!activeTaskNow) return;
    const overId = String(over.id);
    const overTask = useBoardStore
      .getState()
      .tasks.find((task) => task.id === Number(over.id));
    const targetStatus = overId.startsWith("column-")
      ? (overId.replace("column-", "") as TaskStatus)
      : overTask?.status;
    if (!targetStatus || activeTaskNow.status === targetStatus) return;
    const destinationIndex = overTask
      ? useBoardStore
          .getState()
          .tasks.filter((task) => task.status === targetStatus)
          .findIndex((task) => task.id === overTask.id)
      : useBoardStore
          .getState()
          .tasks.filter((task) => task.status === targetStatus).length;
    moveTask(
      activeTaskNow.id,
      targetStatus,
      destinationIndex < 0 ? 0 : destinationIndex,
    );
  };
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null);
    if (!over) return;
    const activeTaskNow = useBoardStore
      .getState()
      .tasks.find((task) => task.id === Number(active.id));
    const overTask = useBoardStore
      .getState()
      .tasks.find((task) => task.id === Number(over.id));
    if (
      activeTaskNow &&
      overTask &&
      activeTaskNow.status === overTask.status &&
      activeTaskNow.id !== overTask.id
    )
      reorderTask(activeTaskNow.id, overTask.id);
  };

  if (isLoading && !initialized)
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-7 w-40" />
            <Skeleton className="mt-2 h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-28" />
        </div>
        <div className="grid gap-4 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-[520px]" />
          ))}
        </div>
      </div>
    );
  if (isError && !initialized)
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="text-center">
          <p className="font-bold">Could not load sprint tasks.</p>
          <p className="mt-1 text-xs text-slate-400">
            Check your internet connection and retry.
          </p>
          <Button className="mt-4" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      </div>
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Sprint 03
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight">
            Delivery board
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Drag tasks between stages and keep the sprint flowing.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => refetch()}>
            <Icon name="refresh" width={16} height={16} /> Refresh source
          </Button>
          <Button onClick={() => setAdding(true)}>
            <Icon name="plus" width={16} height={16} /> Add task
          </Button>
        </div>
      </div>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="grid gap-4 overflow-x-auto pb-2 xl:grid-cols-4">
          {columns.map((column) => (
            <BoardColumn
              key={column.id}
              status={column.id}
              tasks={column.tasks}
              onOpen={(task) => setSelectedId(task.id)}
            />
          ))}
        </div>
        <DragOverlay>
          {activeTask ? (
            <div className="w-[280px] rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm font-bold">{activeTask.title}</p>
              <p className="mt-2 text-[11px] text-slate-400">Moving task…</p>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
      <TaskDrawer taskId={selectedId} onClose={() => setSelectedId(null)} />
      <AddTaskModal open={adding} onClose={() => setAdding(false)} />
    </div>
  );
}
