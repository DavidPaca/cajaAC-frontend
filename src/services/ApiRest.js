import axios from 'axios';

// Vite usa import.meta.env
export const ApiUrl = import.meta.env.VITE_API_URL;
export const TOKEN_KEY = 'token_cajaac';
export const USER_KEY = 'user_info';

const apiRest = axios.create({
    baseURL: ApiUrl,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Adjunta el token de Sanctum en cada petición
apiRest.interceptors.request.use(config => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Token vencido o inválido: limpiamos sesión y volvemos al login
apiRest.interceptors.response.use(
    response => response,
    error => {
        const esLogin = error.config?.url?.includes('/login');
        if (error.response?.status === 401 && !esLogin) {
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem(USER_KEY);
            window.location.href = '/Ingresar';
        }
        return Promise.reject(error);
    }
);

export default apiRest;
