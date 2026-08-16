import { publicApi } from '../../lib/api';
import { API_URLS, DEMO_USERS } from '../../utils/constants';
import type { ApiTodo, Task, TaskStatus, UserProfile } from '../../types';

const statuses: TaskStatus[] = ['backlog', 'in-progress', 'review', 'done'];
const priorities = ['low', 'medium', 'high'] as const;

const userMap = DEMO_USERS as UserProfile[];

export const fetchBoardTasks = async (): Promise<Task[]> => {
  const { data } = await publicApi.get<{ todos: ApiTodo[] }>(
    `${API_URLS.dummy}/todos?limit=30`
  );

  const now = Date.now();

  return data.todos.map((item, index) => {
    const status = item.completed
      ? 'done'
      : statuses[index % statuses.length];

    const createdAt = new Date(
      now - (index + 1) * 86_400_000
    ).toISOString();

    const dueDate = new Date(
      now + (index - 8) * 86_400_000
    ).toISOString().slice(0, 10);

    const assignee = userMap[index % userMap.length];

    return {
      id: item.id,
      title: item.todo.charAt(0).toUpperCase() + item.todo.slice(1),
      description: `Sprint task generated from DummyJSON item #${item.id}. Use this space for implementation notes, acceptance criteria, and context.`,
      status,
      priority: priorities[index % priorities.length],
      assignee,
      dueDate,
      comments: [],
      createdAt,
      completedAt:
        status === 'done'
          ? new Date(
              now - (index + 1) * 43_200_000
            ).toISOString()
          : undefined,
      sprint: Math.floor(index / 10) + 1,
    } satisfies Task;
  });
};