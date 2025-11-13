const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/v1';

export const API_CONFIG = {
  BASE_URL: API_URL,
  ENDPOINTS: {
    TASKS: '/tareas',
    USERS: '/usuarios',
    HEALTH: '/health',
  },
  TIMEOUT: 10000,
};
