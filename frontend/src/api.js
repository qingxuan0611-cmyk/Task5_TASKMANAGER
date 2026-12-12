import axios from 'axios';

const API_URL = 'http://localhost:3000/api/v1/tasks';

export const getTasks = (params) => axios.get(API_URL, { params });
export const getTask = (id) => axios.get(`${API_URL}/${id}`);
export const createTask = (task) => axios.post(API_URL, { task });
export const updateTask = (id, task) => axios.patch(`${API_URL}/${id}`, { task });
export const deleteTask = (id) => axios.delete(`${API_URL}/${id}`);