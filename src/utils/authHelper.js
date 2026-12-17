// src/utils/authHelper.js
import { TOKEN_KEY, USER_KEY } from "../services/ApiRest";

/**
 * Obtiene la información del usuario logueado desde el localStorage.
 * @returns {Object|null} Objeto con id, nombre, email, rol, cargo o null si no existe.
 */
export const getLoggedUserInfo = () => {
    const userInfo = localStorage.getItem(USER_KEY);
    try {
        return userInfo ? JSON.parse(userInfo) : null;
    } catch (error) {
        console.error("Error al parsear user_info:", error);
        return null;
    }
};

/**
 * Obtiene específicamente el ID del usuario logueado.
 * @returns {number|null}
 */
export const getLoggedUserId = () => {
    const user = getLoggedUserInfo();
    return user ? user.id : null;
};

/**
 * Obtiene el token de autenticación.
 */
export const getAuthToken = () => {
    return localStorage.getItem(TOKEN_KEY);
};
