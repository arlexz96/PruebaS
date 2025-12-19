/**
 * Tipos compartidos para las respuestas de la API
 */

export interface ApiResponse<T> {
  statusResponse: boolean;
  error: any;
  data: T | null;
}

export interface TaskItem {
  Id: number;
  Title: string;
  Description: string | null;
  DueDate: string | null;
  CreatedAt: string;
  UpdatedAt: string | null;
  StateId: number;
  State: StateItem;
}

export interface StateItem {
  Id: number;
  Name: string;
  CreatedAt: string;
  UpdatedAt: string | null;
}

export interface CreateTaskRequest {
  Title: string;
  Description?: string | null;
  DueDate?: string | null;
  StateId: number;
}

export interface UpdateTaskRequest {
  Id: number;
  Title?: string | null;
  Description?: string | null;
  DueDate?: string;
  CreatedAt?: string;
  UpdatedAt?: string;
  StateId?: number;
}

export interface CreateStatusRequest {
  Name: string;
}

export interface UpdateStatusRequest {
  Id: number;
  Name: string;
  CreatedAt: string;
  UpdatedAt?: string | null;
}

/**
 * Transforms API task data to UI format
 */
export const transformTaskToUI = (apiTask: any) => {
  const stateName = apiTask.State?.StateName ?? 'Pendiente';

  return {
    id: apiTask.Id?.toString() || '',
    title: apiTask.Title || '',
    description: apiTask.Description || '',
    state: stateName.toLowerCase().replace(/\s+/g, '-'),
    stateId: apiTask.State?.StateId ?? 0,
    stateName: stateName,
    dueDate: new Date(apiTask.DueDate),
    createdAt: new Date(apiTask.CreatedAt),
    updatedAt: apiTask.UpdatedAt ? new Date(apiTask.UpdatedAt) : null,
    priority: 'medium' as const,
    assignedTo: '',
    tags: [],
    modificationHistory: []
  };
};

/**
 * Transforms API state data to UI format
 */
export const transformStateToUI = (apiState: any) => {
  return {
    id: apiState.Id?.toString() || '',
    name: apiState.Name || '',
    description: '',
    color: '#3b82f6',
    createdAt: apiState.CreatedAt ? new Date(apiState.CreatedAt) : new Date(),
    updatedAt: apiState.UpdatedAt ? new Date(apiState.UpdatedAt) : new Date(),
    usageCount: 0,
    isActive: true
  };
};

/**
 * Transforms UI task data to API format for create/update
 */
export const transformTaskToAPI = (uiTask: any) => {
  return {
    Id: uiTask.id ? parseInt(uiTask.id) : undefined,
    Title: uiTask.title,
    Description: uiTask.description || null,
    DueDate: uiTask.dueDate ? new Date(uiTask.dueDate).toISOString() : null,
    StateId: uiTask.stateId || 1,
    CreatedAt: uiTask.createdAt ? new Date(uiTask.createdAt).toISOString() : undefined,
    UpdatedAt: uiTask.updatedAt ? new Date(uiTask.updatedAt).toISOString() : undefined
  };
};

/**
 * Transforms UI state data to API format for create/update
 */
export const transformStateToAPI = (uiState: any) => {
  return {
    Id: uiState.id ? parseInt(uiState.id) : undefined,
    Name: uiState.name,
    CreatedAt: uiState.createdAt ? new Date(uiState.createdAt).toISOString() : new Date().toISOString(),
    UpdatedAt: uiState.updatedAt ? new Date(uiState.updatedAt).toISOString() : null
  };
};