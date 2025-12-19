import axios from 'axios';
import { API_URL } from '../../public/configuration';
import { getToken } from './tokenService';

interface ApiResponse<T> {
    statusResponse: boolean;
    error: any;
    data: T | null;
}

interface StateItem {
    Id: number;
    Name: string;
    CreatedAt: string;
    UpdatedAt: string;
}

interface CreateStatusRequest {
    Name: string;
}

interface UpdateStatusRequest {
    Id: number;
    Name: string;
    CreatedAt: string;
    UpdatedAt?: string | null;
}

/**
 * Obtiene todos los estados con paginación
 * @param pageNumber Número de página (por defecto 1)
 */
export const getAllStates = async (pageNumber: number = 1): Promise<ApiResponse<any[]>> => {
    const result: ApiResponse<any[]> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.get(`${API_URL}/States/GetAllStates`, {
            params: {
                PageNumber: pageNumber,
            },
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        // Handle API wrapper response structure
        // The API returns data that might be wrapped in different ways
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
        result.error = error.response?.data || error.message || 'Error desconocido al cargar los estados';
        console.error('Error en getAllStates:', result.error);
    }
    
    return result;
};

/**
 * Obtiene un estado por su ID
 * @param idStatus ID del estado
 * @param pageNumber Número de página (por defecto 1)
 */
export const getStatusById = async (idStatus: number, pageNumber: number = 1): Promise<ApiResponse<any[]>> => {
    const result: ApiResponse<any[]> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.get(`${API_URL}/States/GetStatusById`, {
            params: {
                IdStatus: idStatus,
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
        result.error = error.response?.data || error.message || 'Error desconocido al cargar el estado';
        console.error('Error en getStatusById:', result.error);
    }
    
    return result;
};

/**
 * Crea un nuevo estado
 * @param statusData Datos del estado a crear
 */
export const createStatus = async (statusData: CreateStatusRequest): Promise<ApiResponse<any>> => {
    const result: ApiResponse<any> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.post(
            `${API_URL}/States/CreateStatus`,
            statusData,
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
        result.error = error.response?.data || error.message || 'Error desconocido al crear el estado';
        console.error('Error en createStatus:', result.error);
    }

    return result;
};

/**
 * Actualiza un estado existente
 * @param statusData Datos del estado a actualizar
 */
export const updateStatus = async (statusData: UpdateStatusRequest): Promise<ApiResponse<boolean>> => {
    const result: ApiResponse<boolean> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.put(
            `${API_URL}/States/UpdateStatus`,
            statusData,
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
        result.error = error.response?.data || error.message || 'Error desconocido al actualizar el estado';
        console.error('Error en updateStatus:', result.error);
    }

    return result;
};

/**
 * Elimina un estado por su ID
 * @param idStatus ID del estado a eliminar
 */
export const deleteStatus = async (idStatus: number): Promise<ApiResponse<boolean>> => {
    const result: ApiResponse<boolean> = { statusResponse: true, error: null, data: null };
    
    try {
        const token = await getToken();
        const response = await axios.delete(`${API_URL}/States/DeleteStatus`, {
            params: {
                IdStatus: idStatus,
            },
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        result.data = response.data;
    } catch (error: any) {
        result.statusResponse = false;
        result.error = error.response?.data || error.message || 'Error desconocido al eliminar el estado';
        console.error('Error en deleteStatus:', result.error);
    }

    return result;
};