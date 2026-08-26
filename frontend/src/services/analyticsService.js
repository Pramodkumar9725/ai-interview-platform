import api from './api';

export const analyticsService = {
  async getDashboardAnalytics() {
    const res = await api.get('/analytics/dashboard');
    return res.data.data;
  },

  async resetAnalytics() {
    const res = await api.delete('/analytics/reset');
    return res.data;
  },
};
