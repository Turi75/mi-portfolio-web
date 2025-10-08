import axios from 'axios';

// ESTA LÍNEA DEBE APUNTAR AL PUERTO 5000
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
});

export const setAuthToken = (token) => {
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common['Authorization'];
  }
};

// --- Funciones de autenticación ---
export const registerUser = (userData) => apiClient.post('/users/register', userData);
export const loginUser = (userData) => apiClient.post('/users/login', userData);

// --- Funciones del portfolio (públicas) ---
export const getSkills = () => apiClient.get('/skills');
export const getProjects = () => apiClient.get('/projects');

// --- Funciones para editar (protegidas) ---
export const createProject = (projectData) => apiClient.post('/projects', projectData);
export const updateProject = (id, projectData) => apiClient.put(`/projects/${id}`, projectData);
export const deleteProject = (id) => apiClient.delete(`/projects/${id}`);

export const createSkill = (skillData) => apiClient.post('/skills', skillData);
export const updateSkill = (id, skillData) => apiClient.put(`/skills/${id}`, skillData);
export const deleteSkill = (id) => apiClient.delete(`/skills/${id}`);