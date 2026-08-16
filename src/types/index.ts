export type TaskStatus = 'backlog' | 'in-progress' | 'review' | 'done';
export type Priority = 'low' | 'medium' | 'high';

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assignee: UserProfile;
  dueDate: string;
  comments: Comment[];
  createdAt: string;
  completedAt?: string;
  sprint: number;
}

export interface ApiTodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export interface ApiUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
}

export interface ApiPost {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface NotificationItem {
  id: number;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}
