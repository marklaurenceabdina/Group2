import axios, { AxiosInstance, AxiosError } from 'axios';

const DEFAULT_ENV_BASE = import.meta.env.VITE_API_BASE_URL || '';
const FALLBACK_BASES = [
    DEFAULT_ENV_BASE,
    'http://localhost:8080/api',
    'http://localhost:8000/api',
    'http://localhost:9000/api',
].filter(Boolean);

// Create Axios instance with initial base (first available)
const apiClient: AxiosInstance = axios.create({
    baseURL: FALLBACK_BASES[0] || 'http://localhost:8080/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true, // Send cookies with requests for session-based auth
});

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        // Add authorization token if it exists
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

// Response interceptor
apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        // Network error (no response) - try alternate base URLs before failing
        const cfg: any = error.config || {};
        const isNetworkError = !error.response;
        if (isNetworkError) {
            cfg._fallbackIndex = cfg._fallbackIndex || 0;
            if (cfg._fallbackIndex < FALLBACK_BASES.length - 1) {
                cfg._fallbackIndex += 1;
                const nextBase = FALLBACK_BASES[cfg._fallbackIndex];
                // update instance default and retry the request
                apiClient.defaults.baseURL = nextBase;
                cfg.baseURL = nextBase;
                return axios.request(cfg);
            }
        }

        // Handle 401 Unauthorized
        if (error.response?.status === 401) {
            localStorage.removeItem('authToken');
            window.location.href = '/login';
        }

        // Handle 403 Forbidden
        if (error.response?.status === 403) {
            console.error('Access denied:', error.response.data);
        }

        // Handle errors
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default apiClient;
