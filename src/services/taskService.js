import apiClient from './apiService';
import { API_CONFIG } from '../config/apiConfig';

const TASKS_ENDPOINT = API_CONFIG.ENDPOINTS.TASKS;

export const taskService = {
  getAllTasks: async () => {
    try {
      const response = await apiClient.get(TASKS_ENDPOINT);
      return response.data;
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  },

  getTaskById: async (id) => {
    try {
      const response = await apiClient.get(`${TASKS_ENDPOINT}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching task ${id}:`, error);
      throw error;
    }
  },

  createTask: async (taskData) => {
    try {
      const response = await apiClient.post(TASKS_ENDPOINT, taskData);
      return response.data;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  },

  updateTask: async (id, taskData) => {
    try {
      const response = await apiClient.put(`${TASKS_ENDPOINT}/${id}`, taskData);
      return response.data;
    } catch (error) {
      console.error(`Error updating task ${id}:`, error);
      throw error;
    }
  },

  deleteTask: async (id) => {
    try {
      await apiClient.delete(`${TASKS_ENDPOINT}/${id}`);
      return true;
    } catch (error) {
      console.error(`Error deleting task ${id}:`, error);
      throw error;
    }
  },
};
