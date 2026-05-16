import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL || 'https://blackcoffer-dashboard-1-fokw.onrender.com/api/insights';

function qs(params) {
    const q = Object.entries(params).filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
    return q ? `?${q}` : '';
}

export const api = {
    getStats: (f) => axios.get(`${BASE}/stats${qs(f)}`).then(r => r.data),
    getByTopic: (f) => axios.get(`${BASE}/by-topic${qs(f)}`).then(r => r.data),
    getByRegion: (f) => axios.get(`${BASE}/by-region${qs(f)}`).then(r => r.data),
    getByCountry: (f) => axios.get(`${BASE}/by-country${qs(f)}`).then(r => r.data),
    getBySector: (f) => axios.get(`${BASE}/by-sector${qs(f)}`).then(r => r.data),
    getByPestle: (f) => axios.get(`${BASE}/by-pestle${qs(f)}`).then(r => r.data),
    getByYear: (f) => axios.get(`${BASE}/by-year${qs(f)}`).then(r => r.data),
    getBySwot: (f) => axios.get(`${BASE}/by-swot${qs(f)}`).then(r => r.data),
    getByCity:    (f) => axios.get(`${BASE}/by-city${qs(f)}`).then(r => r.data),
    getFilters: () => axios.get(`${BASE}/filters`).then(r => r.data),
};