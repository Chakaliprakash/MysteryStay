import api from './api';

/**
 * Pure backend-driven deal service.
 * All hotel names, brand chains, prices, clues, and imageUrls come strictly from MySQL via Spring Boot.
 */
export const dealService = {
  async getPublicDeals() {
    const response = await api.get('/deals');
    return response.data?.data || [];
  },

  async getDealById(dealId) {
    const response = await api.get(`/deals/${dealId}`);
    return response.data?.data || null;
  },

  async createMysteryDeal(dealData) {
    const response = await api.post('/deals', dealData);
    return response.data;
  },

  async getMyDeals() {
    const response = await api.get('/deals/my');
    return response.data;
  },
};
