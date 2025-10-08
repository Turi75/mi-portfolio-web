import axios from 'axios';

// SOLUCIÓN DIRECTA:
// Apuntamos explícitamente a la dirección del backend en el puerto 5000.
// Esto elimina cualquier posible error de configuración local.
const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api', 
});

// Las siguientes líneas no cambian
export const getSkills = () => apiClient.get('/skills');
export const getProjects = () => apiClient.get('/projects');