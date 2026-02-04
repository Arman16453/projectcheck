import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Visitor API calls
export const visitorAPI = {
  // Get all visitors
  getAllVisitors: async () => {
    try {
      const response = await api.get('/visitors');
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Error fetching visitors' };
    }
  },

  // Get single visitor by Pass ID
  getVisitorById: async (passId) => {
    try {
      const response = await api.get(`/visitors/${passId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Error fetching visitor' };
    }
  },

  // Register new visitor
  registerVisitor: async (visitorData) => {
    try {
      const response = await api.post('/visitors', visitorData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Error registering visitor' };
    }
  },

  // Update visitor status
  updateVisitorStatus: async (passId, status) => {
    try {
      const response = await api.put(`/visitors/${passId}`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Error updating visitor' };
    }
  },

  // Check-in visitor
  checkInVisitor: async (passId) => {
    try {
      const response = await api.post(`/visitors/${passId}/checkin`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Error checking in visitor' };
    }
  },

  // Check-out visitor
  checkOutVisitor: async (passId) => {
    try {
      const response = await api.post(`/visitors/${passId}/checkout`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Error checking out visitor' };
    }
  },

  // Delete visitor
  deleteVisitor: async (passId) => {
    try {
      const response = await api.delete(`/visitors/${passId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Error deleting visitor' };
    }
  },

  // Get statistics
  getStatistics: async () => {
    try {
      const response = await api.get('/visitors/stats/overview');
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Error fetching statistics' };
    }
  }
};

export default api;
