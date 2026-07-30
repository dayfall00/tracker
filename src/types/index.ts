export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  categoryId?: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  categoryId?: string;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  lastSavedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  color?: string;
}

export interface Topic {
  id: string;
  name: string;
  description?: string;
  progress: number; // 0-100
}

export interface Project {
  id: string;
  name: string;
  description: string;
  githubUrl?: string;
  liveUrl?: string;
  technologies: string[];
  status: 'planning' | 'in-progress' | 'completed';
}

export interface Application {
  id: string;
  companyName: string;
  role: string;
  status: 'applied' | 'interviewing' | 'offered' | 'rejected' | 'accepted';
  appliedDate: string;
  link?: string;
  notes?: string;
}

export interface StudySession {
  id: string;
  topicId: string;
  startTime: string;
  endTime?: string;
  durationMinutes?: number;
  notes?: string;
}
