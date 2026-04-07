import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
});

// Fetch search results based on query params
export const searchInventory = async (params) => {
  try {
    const response = await api.get('/search', { params });
    return response.data; // { success, count, data }
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || 'Error fetching data');
    }
    throw new Error('Network error or server is unreachable');
  }
};
