import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});

export const processInput = async (data) => {
  try {
    const formData = new URLSearchParams();
    formData.append('text', data.text || '');
    formData.append('image_b64', data.image_b64 || '');
    formData.append('name', data.name || 'mesh_output');
    formData.append('market_research', data.market_research);

    const response = await api.post('/process', formData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getDownloadUrl = (sessionId, filename) => {
  return `${API_BASE_URL}/download/${sessionId}/${filename}`;
};