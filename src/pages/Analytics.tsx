import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { useBoardStore } from "../features/board/boardStore";
import {
  completionTrend,
  priorityByStatus,
  priorityData,
  statusData,
  velocityData,
} from "../features/analytics/analytics";
import { Button } from "../components/ui/Button";
import { Link } from "react-router-dom";

const PIE_COLORS = ["#94a3b8", "#3b82f6", "#f59e0b", "#10b981"];

function ChartCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <h3 className="text-sm font-bold">{title}</h3>
        <p className="mt-1 text-[11px] text-slate-400">{description}</p>
      </div>
      <div className="mt-5 h-[260px]">{children}</div>
    </div>
  );
}

export function Analytics() {
  const tasks = useBoardStore((s) => s.tasks);
  const status = useMemo(() => statusData(tasks), [tasks]);
  const priority = useMemo(() => priorityData(tasks), [tasks]);
  const byStatus = useMemo(() => priorityByStatus(tasks), [tasks]);
  const velocity = useMemo(() => velocityData(tasks), [tasks]);
  const trend = useMemo(() => completionTrend(tasks), [tasks]);
  const done = tasks.filter((t) => t.status === "done").length;

  if (!tasks.length)
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="text-center">
          <h2 className="text-xl font-black">Analytics follows your board</h2>
          <p className="mt-2 text-sm text-slate-500">
            Open the sprint board first so we have task data to visualize.
          </p>
          <Link to="/board">
            <Button className="mt-4">Open board</Button>
          </Link>
        </div>
      </div>
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Sprint intelligence
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight">Analytics</h2>
          <p className="mt-1 text-sm text-slate-500">
            All charts are calculated directly from the current board state.
          </p>
        </div>
        <div className="rounded-xl bg-white px-4 py-3 text-right shadow-sm dark:bg-slate-900">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">
            Completed
          </p>
          <p className="text-xl font-black">
            {done}
            <span className="ml-1 text-xs font-medium text-slate-400">
              tasks
            </span>
          </p>
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard
          title="Sprint velocity"
          description="Completed tasks grouped by sprint."
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={velocity}>
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                opacity={0.4}
              />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar
                dataKey="completed"
                name="Completed"
                fill="#0f172a"
                radius={[7, 7, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard
          title="Task status"
          description="Current distribution across workflow stages."
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={status}
                dataKey="count"
                nameKey="name"
                innerRadius={64}
                outerRadius={92}
                paddingAngle={4}
              >
                {status.map((_, index) => (
                  <Cell
                    key={index}
                    fill={PIE_COLORS[index % PIE_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard
          title="Priority breakdown"
          description="Open and completed work by priority."
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byStatus}>
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                opacity={0.4}
              />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="High" stackId="a" fill="#ef4444" />
              <Bar dataKey="Medium" stackId="a" fill="#f59e0b" />
              <Bar dataKey="Low" stackId="a" fill="#94a3b8" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard
          title="Completion trend"
          description="Completed work over the last seven days."
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trend}>
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                opacity={0.4}
              />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="completed"
                name="Completed"
                stroke="#0f172a"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        {priority.map((item) => (
          <div
            key={item.name}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs text-slate-400">{item.name} priority</p>
            <p className="mt-2 text-2xl font-black">{item.count}</p>
            <div className="mt-3 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-slate-950 dark:bg-white"
                style={{
                  width: `${tasks.length ? (item.count / tasks.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
