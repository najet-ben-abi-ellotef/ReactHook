
import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

const api = axios.create({
    baseURL:import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// 1. Intercepteur de requête : ajouter automatiquement le JWT
api.interceptors.request.use(
    (config) => {
        const token = store.getState().auth.token || localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 2. Intercepteur de réponse : gérer automatiquement les erreurs 401
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {

        if (error.response?.status === 401) {
            store.dispatch(logout());
            window.location.href = '/login';
        }

        return Promise.reject(error);
    }
);

export default api;
