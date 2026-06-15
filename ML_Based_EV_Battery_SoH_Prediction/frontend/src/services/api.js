import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const authService = {
  login: async (username, password) => {
    const params = new URLSearchParams();
    params.append('username', username);
    params.append('password', password);
    const res = await api.post('/auth/token', params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
    localStorage.setItem('token', res.data.access_token);
    return res.data;
  },
  signup: async (username, email, password) => {
    const res = await api.post('/auth/signup', { username, email, password });
    return res.data;
  },
  getCurrentUser: async () => {
    const res = await api.get('/auth/me');
    return res.data;
  },
  logout: () => {
    localStorage.removeItem('token');
  }
};

export const predictionService = {
  makePrediction: async (predictionInput) => {
    const res = await api.post('/predict/', predictionInput);
    return res.data;
  },
  ocrExtract: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post('/predict/ocr-extract', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
  }
};

export const datasetService = {
  uploadDataset: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post('/dataset/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
  },
  getSampleDataset: async () => {
    const res = await api.get('/dataset/sample');
    return res.data;
  }
};

export const analyticsService = {
  getCurves: async (maxCycles = 500) => {
    const res = await api.get(`/analytics/curves?max_cycles=${maxCycles}`);
    return res.data;
  },
  getFeatureImportance: async () => {
    const res = await api.get('/analytics/feature-importance');
    return res.data;
  }
};

export const modelService = {
  getMetrics: async () => {
    const res = await api.get('/models/metrics');
    return res.data;
  },
  triggerTraining: async () => {
    const res = await api.post('/models/train');
    return res.data;
  }
};

export const reportService = {
  downloadPdf: async (predictionData) => {
    const res = await api.post('/generate-report/pdf', predictionData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'battery_health_report.pdf');
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
  downloadCsv: async (predictionData) => {
    const res = await api.post('/generate-report/csv', predictionData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'battery_health_result.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
};

export default api;
