export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  dueDate: Date;
  state: TaskState;
  modificationHistory: ModificationEntry[];
  assignedTo?: string;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
}

export type TaskState = 'pending' | 'in-progress' | 'completed' | 'blocked' | 'review';

export interface ModificationEntry {
  id: string;
  timestamp: Date;
  action: string;
  user: string;
  previousValue?: string;
  newValue?: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  dueDate: string;
  state: TaskState;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
}

export interface StateOption {
  value: TaskState;
  label: string;
  description?: string;
}