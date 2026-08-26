import api from './api';

export const authService = {
  async register(data) {
    const res = await api.post('/auth/register', data);
    if (res.data.accessToken) {
      localStorage.setItem('interview_ai_token', res.data.accessToken);
      localStorage.setItem('interview_ai_refresh', res.data.refreshToken);
      localStorage.setItem('interview_ai_user', JSON.stringify(res.data.user));
    }
    return res.data;
  },

  async login(credentials) {
    const res = await api.post('/auth/login', credentials);
    if (res.data.accessToken) {
      localStorage.setItem('interview_ai_token', res.data.accessToken);
      localStorage.setItem('interview_ai_refresh', res.data.refreshToken);
      localStorage.setItem('interview_ai_user', JSON.stringify(res.data.user));
    }
    return res.data;
  },

  async demoLogin() {
    const res = await api.post('/auth/demo-login');
    if (res.data.accessToken) {
      localStorage.setItem('interview_ai_token', res.data.accessToken);
      localStorage.setItem('interview_ai_refresh', res.data.refreshToken);
      localStorage.setItem('interview_ai_user', JSON.stringify(res.data.user));
    }
    return res.data;
  },

  async getCurrentUser() {
    const res = await api.get('/auth/me');
    return res.data.user;
  },

  async updateProfile(profileData) {
    const res = await api.put('/auth/profile', profileData);
    if (res.data.user) {
      localStorage.setItem('interview_ai_user', JSON.stringify(res.data.user));
    }
    return res.data;
  },

  logout() {
    localStorage.removeItem('interview_ai_token');
    localStorage.removeItem('interview_ai_refresh');
    localStorage.removeItem('interview_ai_user');
  },

  getStoredUser() {
    try {
      const user = localStorage.getItem('interview_ai_user');
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  },

  getToken() {
    return localStorage.getItem('interview_ai_token');
  },
};
