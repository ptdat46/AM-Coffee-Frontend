// utils/api.js
import axios from 'axios';
// import { setCookie, getCookie, removeCookie } from './cookie';
import Cookies from 'js-cookie';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

// Tạo axios instance
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Accept': 'application/json',
    },
});

apiClient.interceptors.request.use(
    (config) => {
        const token = Cookies.get('authToken');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Tự động set Content-Type cho JSON, bỏ qua cho FormData
        if (config.data && !(config.data instanceof FormData)) {
            config.headers['Content-Type'] = 'application/json';
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - Xử lý response và error
apiClient.interceptors.response.use(
    (response) => {
        const responseData = response.data?.data !== undefined ? response.data.data : response.data;
        return { success: true, data: responseData, status: response.status };
    },
    (error) => {
        if (error.response?.status === 401) {
            Cookies.remove('authToken');
            const path = window.location.pathname || '/';
            // Choose login target by section; default to user login
            let target = '/login';
            if (path.startsWith('/admin')) target = '/admin/login';
            else if (path.startsWith('/manager')) target = '/manager/login';
            else if (path.startsWith('/editor')) target = '/editor/login';
            // Avoid reload loop if already at target or at home
            if (path !== target && path !== '/') {
                window.location.replace(target);
            }
        }
        const errorMessage = error.response?.data?.message || error.message || 'Network Error';
        const errorData = error.response?.data?.errors || null;
        return { success: false, error: errorMessage, data: errorData, status: error.response?.status };
    }
);

// API methods
export const api = {
    get: (endpoint) => apiClient.get(endpoint),

    post: (endpoint, data) => apiClient.post(endpoint, data),

    put: (endpoint, data) => apiClient.put(endpoint, data),

    delete: (endpoint, data = null) => {
        if (data) {
            return apiClient.delete(endpoint, { data });
        }
        return apiClient.delete(endpoint);
    },
};

export const setAuthToken = (token) => {
    Cookies.set('authToken', token, {
        expires: 7,
        path: '/', 
    });
}

export const setAuthRole = (role) => {
    Cookies.set('authRole', role, {
        expires: 7,
        path: '/', 
    });
}



// Admin API methods
export const adminApi = {
    // Analytics
    getPostAnalytics: () => api.get('/admin/analytics/posts'),
    getWeeklyStats: () => api.get('/admin/analytics/weekly-stats'),
    
    // Employee Management
    getAllEmployees: () => api.get('/admin/employees/get-all-employees'),
    addEmployee: (employeeData) => api.post('/admin/employees/add-employee', employeeData),
    deleteEmployees: (employeeIds) => api.post('/admin/employees/delete-employees', { "employees" : employeeIds }),
    updateRoleEmployees: (employees) => api.post('/admin/employees/update-role-employees', { "employees" : employees }),

    // Product Management
    getAllProducts: () => api.get('/admin/products/get-all-products'),
    addProduct: (productData) => api.post('/admin/products/add-product', productData),
    deleteProduct: (productId) => api.post('/admin/products/delete-product', { id: productId }),
    updateProduct: (productId, productData) => api.put(`/admin/products/update-product/${productId}`, productData),
};

// Manager API methods
export const managerApi = {
    getPosts: () => api.get('/manager/posts'),
    getPostDetail: (id) => api.get(`/manager/posts/${id}`),
    updateStatusPost: (id, status) => api.post('/manager/posts/update-status-post', { id, status }),
    updatePostStats: (postId, likes, views) => api.post('/manager/posts/update-post-stats', { post_id: postId, likes, views }),
};

// Editor API methods
export const editorApi = {
    getAllMyPosts: () => api.get('/editor/posts/get-all-my-posts'),
    addPost: (postData) => api.post('/editor/posts/add-post', postData),
};
