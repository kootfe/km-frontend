import axios from 'axios';
const axiosInstence = axios.create({
    baseURL: 'http://localhost:8080',
});

interface ApiResponse<T = any> {
    success: boolean;
    data: T;
    error: string | null;
    err_code: number | null;
};

axiosInstence.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

axiosInstence.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.resolve(error.response?.data ?? { success: false, error: 'Network error', data: null })
);

const api = axiosInstence as unknown as {
    get<T = any>(url: string, config?: any): Promise<ApiResponse<T>>;
    post<T = any>(url: string, data?: any, config?: any): Promise<ApiResponse<T>>;
    put<T = any>(url: string, data?: any, config?: any): Promise<ApiResponse<T>>;
    delete<T = any>(url: string, config?: any): Promise<ApiResponse<T>>;
};

export async function ensureLoggedIn(): Promise<boolean> {
    if (!localStorage.getItem("token"))
        return false;

    let res = await api.get('/auth/me');
    if (res.err_code == 1) {
        localStorage.removeItem("token");
        return false;
    }

    return true;
}

export default api;
