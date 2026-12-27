import api from './api';

export const computeDsaScore = (deal) => {
  const discount = Number(deal.discountPercent || 0);
  const rating = Number(deal.starRating || 0);
  const price = Number(deal.mysteryPrice || 0);
  return Number(((discount * 1.5) + (rating * 10) - (price * 0.05)).toFixed(2));
};

export const DEFAULT_SUGGESTIONS = [
  'List all deals',
  'Sort by lowest price',
  'Highest discount',
  'Best 3-night window in Goa',
  'Explain Trie',
];

/**
 * 100% live backend AI query — calls POST /api/v1/ai/chat directly.
 * Zero hardcoded deals, prices, or image URLs in the frontend.
 */
export const askMysteryStayAI = async (rawQuery) => {
  const query = (rawQuery || '').trim();
  const res = await api.post('/ai/chat', { message: query });
  const data = res.data?.data;

  if (!data) {
    throw new Error('Empty response from backend AI service.');
  }

  const normalizedDeals = (data.deals || []).map((deal) => ({
    ...deal,
    dsaScore: computeDsaScore(deal),
  }));

  return {
    text: data.reply,
    source: data.source || 'Live DB',
    algoTag: data.algoTag || 'DB Query',
    deals: normalizedDeals,
    windowResult: data.windowResult
      ? {
          ...data.windowResult,
          bestStartDate: data.windowResult.bestStartDate || data.windowResult.bestCheckInDate,
          bestEndDate: data.windowResult.bestEndDate || data.windowResult.bestCheckOutDate,
          totalOptimizedCost: data.windowResult.totalOptimizedCost ?? data.windowResult.totalCost,
          city: normalizedDeals[0]?.city || '',
          dealId: normalizedDeals[0]?.dealId || data.windowResult.dealId,
        }
      : null,
    geminiPowered: Boolean(data.geminiPowered),
    searchUrl: normalizedDeals.length > 1 ? '/v1/hotels' : undefined,
  };
};
