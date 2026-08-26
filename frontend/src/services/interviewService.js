import api from './api';

export const interviewService = {
  async startInterview(config) {
    const res = await api.post('/interviews/start', config);
    return res.data;
  },

  async submitAnswer(sessionId, questionId, payload) {
    const res = await api.post(
      `/interviews/${sessionId}/questions/${questionId}/answer`,
      payload
    );
    return res.data;
  },

  async completeInterview(sessionId) {
    const res = await api.post(`/interviews/${sessionId}/complete`);
    return res.data;
  },

  async getSession(sessionId) {
    const res = await api.get(`/interviews/${sessionId}`);
    return res.data;
  },

  async getUserSessions(params = {}) {
    const res = await api.get('/interviews', { params });
    return res.data;
  },
};
