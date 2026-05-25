import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:8000/api' });

export const getEmployees    = (params) => api.get('/employees/', { params });
export const createEmployee  = (data)   => api.post('/employees/', data);
export const updateEmployee  = (id, d)  => api.patch(`/employees/${id}/`, d);
export const deleteEmployee  = (id)     => api.delete(`/employees/${id}/`);