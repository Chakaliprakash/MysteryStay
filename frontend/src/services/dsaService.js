import api from './api';

export const dsaService = {
  /**
   * Live backend Multi-Attribute Inverted Index + Min-Heap Top-K search.
   * Zero hardcoded data or image URLs in frontend.
   */
  async searchDeals(params = {}) {
    const response = await api.get('/search/deals', { params });
    const payload = response.data?.data;
    const list = Array.isArray(payload) ? payload : (payload?.deals || []);
    return list.map((item) =>
      item?.deal
        ? { ...item.deal, valueScore: item.valueScore, scoreExplanation: item.explanation }
        : item
    );
  },

  /**
   * Live backend Sliding Window Stay Price Optimizer.
   */
  async getBestStayWindow(dealId, stayLength = 3) {
    const response = await api.get(`/search/deals/${dealId}/best-window`, {
      params: { stayLength },
    });
    const d = response.data?.data;
    if (!d) return null;
    return {
      ...d,
      bestStartDate: d.bestStartDate || d.bestCheckInDate,
      bestEndDate: d.bestEndDate || d.bestCheckOutDate,
      totalOptimizedCost: d.totalOptimizedCost ?? d.totalCost,
    };
  },
};
