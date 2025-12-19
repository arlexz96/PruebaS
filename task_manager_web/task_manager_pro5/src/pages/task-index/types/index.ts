export interface Task {
  id: string;
  title: string;
  description?: string;
  state: string;
  stateId?: number;
  stateName?: string;
  dueDate: Date;
  createdAt: Date;
  updatedAt?: Date | null;
  priority: 'low' | 'medium' | 'high';
  assignedTo?: string;
  tags?: string[];
  modificationHistory?: any[];
}