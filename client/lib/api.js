import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL}/api`
    : '/api',
  timeout: 60000,
});

export const analyzeConversations = async (text, useDemo = false) => {
  const { data } = await api.post('/analyze', { text, useDemo });
  return data;
};

export const getDemoData = async () => {
  const { data } = await api.get('/demo-data');
  return data;
};

export const getHistory = async () => {
  const { data } = await api.get('/history');
  return data;
};

export default api;
