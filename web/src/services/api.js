import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Health Readings API
export const healthAPI = {
  // Get all readings
  getAllReadings: async (limit = 10, userId = 'anonymous') => {
    try {
      const response = await api.get(`/readings?limit=${limit}&userId=${userId}`)
      return response.data
    } catch (error) {
      console.error('Error fetching readings:', error)
      throw error
    }
  },

  // Get single reading
  getReading: async (id) => {
    try {
      const response = await api.get(`/readings/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching reading:', error)
      throw error
    }
  },

  // Create new reading
  createReading: async (readingData) => {
    try {
      const response = await api.post('/readings', readingData)
      return response.data
    } catch (error) {
      console.error('Error creating reading:', error)
      throw error
    }
  },

  // Get statistics
  getStats: async (userId = 'anonymous') => {
    try {
      const response = await api.get(`/stats?userId=${userId}`)
      return response.data
    } catch (error) {
      console.error('Error fetching stats:', error)
      throw error
    }
  },

  // Delete reading
  deleteReading: async (id) => {
    try {
      const response = await api.delete(`/readings/${id}`)
      return response.data
    } catch (error) {
      console.error('Error deleting reading:', error)
      throw error
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await api.get('/health')
      return response.data
    } catch (error) {
      console.error('Error checking API health:', error)
      throw error
    }
  }
}

export default api
