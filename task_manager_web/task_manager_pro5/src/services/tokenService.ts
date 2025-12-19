import axios from 'axios';
import { API_URL, USER, PASSWORD } from '../../public/configuration';

let mainToken = "";

const TOKEN_EXPIRATION_TIME = 3600000; // 1 hora

// Reset token after expiration
setTimeout(() => {
    mainToken = "";
}, TOKEN_EXPIRATION_TIME);

/**
 * Obtiene el token de autenticación de la API
 * Si el token ya existe y no ha expirado, lo retorna
 * Si no existe, realiza la petición de autenticación
 */
export const getToken = async (): Promise<string> => {
    if (!mainToken) {
        try {
            console.log('Enviando credenciales de autenticación', { USER, PASSWORD });
            const response = await axios.post(
                `${API_URL}/Token/Authentication`,
                {
                    User: USER,
                    Password: PASSWORD,
                },
                {
                    headers: { "Content-Type": "application/json; charset=utf-8" }
                }
            );

            mainToken = response.data.token;
            
            // Configurar timeout para limpiar el token después de expiración
            setTimeout(() => {
                mainToken = "";
            }, TOKEN_EXPIRATION_TIME);
            
            return mainToken;
        } catch (error: any) {
            console.error("Error al obtener el token:", error.message || error);
            throw new Error(error.message || "Error desconocido al obtener el token");
        }
    } else {
        return mainToken;
    }
};

/**
 * Limpia el token manualmente (útil para logout)
 */
export const clearToken = () => {
    mainToken = "";
};