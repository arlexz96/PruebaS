import axios from 'axios';
import { API_URL } from '../../public/configuration';
import { getToken } from './tokenService';

interface ApiResponse<T> {
    statusResponse: boolean;
    error: any;
    data: T | null;
}

interface TaskItem {
    Id: number;
    Title: string;
    Description: string | null;
    DueDate: string | null;
    CreatedAt: string;
    UpdatedAt: string | null;
    StateId: number;
    State: {
        Id: number;
        Name: string;
        CreatedAt: string;
        UpdatedAt: string | null;
    };
}

interface CreateTaskRequest {
    Title: string;
    Description?: string | null;
    DueDate?: string | null;
    StateId: number;
}

interface UpdateTaskRequest {
    Id: number;
    Title?: string | null;
    Description?: string | null;
    DueDate?: string;
    CreatedAt?: string;
    UpdatedAt?: string;
    StateId?: number;
}

/**
 * Obtiene todas las tareas con paginación
 * @param pageNumber Número de página (por defecto 1)
 */
export const getAllTasks = async (pageNumber: number = 1): Promise<ApiResponse<TaskItem[]>> => {
    const result: ApiResponse<TaskItem[]> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.get(`${API_URL}/Tasks/GetAllTasks`, {
            params: {
                PageNumber: pageNumber,
            },
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        // Handle API wrapper response structure
        // The API returns a ResultOperation wrapper, extract the actual data
        if (response.data) {
            // Check if response.data has a 'data' property (common wrapper pattern)
            if (response.data.data && Array.isArray(response.data.data)) {
                result.data = response.data.data;
            } 
            // Check if response.data itself is the array
            else if (Array.isArray(response.data)) {
                result.data = response.data;
            }
            // Check for other common wrapper properties
            else if (response.data.result && Array.isArray(response.data.result)) {
                result.data = response.data.result;
            }
            else if (response.data.items && Array.isArray(response.data.items)) {
                result.data = response.data.items;
            }
            else {
                console.warn('Unexpected API response structure:', response.data);
                result.data = [];
            }
        }
    } catch (error: any) {
        result.statusResponse = false;
        result.error = error.response?.data || error.message || 'Error desconocido al cargar las tareas';
        console.error('Error en getAllTasks:', result.error);
    }

    return result;
};

/**
 * Obtiene una tarea por su ID
 * @param idTask ID de la tarea
 * @param pageNumber Número de página (por defecto 1)
 */
export const getTaskById = async (idTask: number, pageNumber: number = 1): Promise<ApiResponse<TaskItem[]>> => {
    const result: ApiResponse<TaskItem[]> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.get(`${API_URL}/Tasks/GetTaskById`, {
            params: {
                IdTask: idTask,
                PageNumber: pageNumber,
            },
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        // Handle API wrapper response structure
        if (response.data) {
            if (response.data.data && Array.isArray(response.data.data)) {
                result.data = response.data.data;
            } else if (Array.isArray(response.data)) {
                result.data = response.data;
            } else if (response.data.result && Array.isArray(response.data.result)) {
                result.data = response.data.result;
            } else if (response.data.items && Array.isArray(response.data.items)) {
                result.data = response.data.items;
            } else {
                console.warn('Unexpected API response structure:', response.data);
                result.data = [];
            }
        }
    } catch (error: any) {
        result.statusResponse = false;
        result.error = error.response?.data || error.message || 'Error desconocido al cargar la tarea';
        console.error('Error en getTaskById:', result.error);
    }

    return result;
};

/**
 * Crea una nueva tarea
 * @param taskData Datos de la tarea a crear
 */
export const createTask = async (taskData: CreateTaskRequest): Promise<ApiResponse<any>> => {
    const result: ApiResponse<any> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.post(
            `${API_URL}/Tasks/CreateTask`,
            taskData,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        result.data = response.data;
    } catch (error: any) {
        result.statusResponse = false;
        result.error = error.response?.data || error.message || 'Error desconocido al crear la tarea';
        console.error('Error en createTask:', result.error);
    }

    return result;
};

/**
 * Actualiza una tarea existente
 * @param taskData Datos de la tarea a actualizar
 */
export const updateTask = async (taskData: UpdateTaskRequest): Promise<ApiResponse<boolean>> => {
    const result: ApiResponse<boolean> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.put(
            `${API_URL}/Tasks/UpdateTask`,
            taskData,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        result.data = response.data;
    } catch (error: any) {
        result.statusResponse = false;
        result.error = error.response?.data || error.message || 'Error desconocido al actualizar la tarea';
        console.error('Error en updateTask:', result.error);
    }

    return result;
};

/**
 * Elimina una tarea por su ID
 * @param idTask ID de la tarea a eliminar
 */
export const deleteTask = async (idTask: number): Promise<ApiResponse<boolean>> => {
    const result: ApiResponse<boolean> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.delete(`${API_URL}/Tasks/DeleteTask`, {
            params: {
                IdTask: idTask,
            },
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        result.data = response.data;
    } catch (error: any) {
        result.statusResponse = false;
        result.error = error.response?.data || error.message || 'Error desconocido al eliminar la tarea';
        console.error('Error en deleteTask:', result.error);
    }

    return result;
};