export interface TaskState {
  id: string;
  name: string;
  description: string;
  color: string;
  createdAt: Date;
  updatedAt: Date;
  usageCount: number;
  isActive: boolean;
}

export interface StateFormData {
  name: string;
  description: string;
  color: string;
}

export interface StateFilters {
  search: string;
  isActive?: boolean;
}

export interface PaginationData {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface BulkActionData {
  selectedIds: string[];
  action: 'delete' | 'activate' | 'deactivate';
}

export interface StateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: StateFormData) => void;
  initialData?: TaskState;
  mode: 'create' | 'edit';
}

export interface StateCardProps {
  state: TaskState;
  onEdit: (state: TaskState) => void;
  onDelete: (id: string) => void;
  onToggleActive: (id: string) => void;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export interface DeleteConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  stateName: string;
  usageCount: number;
}

export interface StateListProps {
  states: TaskState[];
  onEdit: (state: TaskState) => void;
  onDelete: (id: string) => void;
  onToggleActive: (id: string) => void;
  selectedIds: string[];
  onSelectState: (id: string) => void;
  onSelectAll: () => void;
  isAllSelected: boolean;
}

export interface StateStatsProps {
  totalStates: number;
  activeStates: number;
  inactiveStates: number;
  totalUsage: number;
}