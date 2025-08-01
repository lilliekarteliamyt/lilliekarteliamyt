import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Games API
export const gamesAPI = {
  // Get all games
  getGames: async () => {
    try {
      const response = await api.get('/games');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch games');
    }
  },

  // Start a game session
  playGame: async (gameId, userId = null) => {
    try {
      const response = await api.post('/games/play', {
        game_id: gameId,
        user_id: userId
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to start game');
    }
  },

  // Complete a game session
  completeGame: async (sessionId, score, coinsEarned) => {
    try {
      const response = await api.post('/games/complete', {
        session_id: sessionId,
        score: score,
        coins_earned: coinsEarned
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to complete game');
    }
  }
};

// Contact API
export const contactAPI = {
  // Submit contact form
  submitContact: async (contactData) => {
    try {
      const response = await api.post('/contact', contactData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to submit contact form');
    }
  },

  // Get all contacts (admin)
  getContacts: async () => {
    try {
      const response = await api.get('/contacts');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch contacts');
    }
  }
};

// User API
export const userAPI = {
  // Create or get user session
  createSession: async (username = null) => {
    try {
      const response = await api.post('/user/session', {
        username: username
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to create user session');
    }
  }
};

// Leaderboard API
export const leaderboardAPI = {
  // Get leaderboard
  getLeaderboard: async () => {
    try {
      const response = await api.get('/leaderboard');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch leaderboard');
    }
  }
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await api.get('/');
    return response.data;
  } catch (error) {
    throw new Error('Backend is not responding');
  }
};

export default api;