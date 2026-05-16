import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api/dashboard',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const createDashboard = async (payload) => {
    const response = await api.post('/', payload);
    return response.data;
}

export const fetchDashboardData = async () => {
    const response = await api.get('/');
    return response.data;
};

export const fetchDashboardById = async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
};

export const fetchUpdateDashboard = async (payload) => {
    const response = await api.put('/', payload);
    return response.data;
};

export const deleteDashboard = async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
}

export default {
    createDashboard,
    fetchDashboardData,
    fetchDashboardById,
    fetchUpdateDashboard,
    deleteDashboard
};
