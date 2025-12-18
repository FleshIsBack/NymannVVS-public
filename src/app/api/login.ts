import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE = 'https://ram-insight.com/api';

export const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
});

//     Attach token to every request
api.interceptors.request.use((config) => {
    const token = Cookies.get('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Generic helpers
export const list = <T>(path: string) => api.get<T[]>(path).then(r => r.data);
export const getOne = <T>(path: string, id: number | string) => api.get<T>(`${path}/${id}`).then(r => r.data);
export const createOne = <T>(path: string, payload: unknown) => api.post<T>(path, payload).then(r => r.data);
export const updateOne = <T>(path: string, id: number | string, payload: unknown) => api.put<T>(`${path}/${id}`, payload).then(r => r.data);
export const deleteOne = (path: string, id: number | string) => api.delete(`${path}/${id}`).then(r => r.data);

// Auth
export const login = async (username: string, password: string, role: string) => {
    const res = await api.post<{ token: string }>(`/Auth/login`, { username, password, role });

    // store token in cookie
    Cookies.set('token', res.data.token, {
        expires: 2 / 24,        // 2 hours
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
    });

    return res.data;
};
