import axios from 'axios';

const BASE_URL = 'https://blog-api-t6u0.onrender.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const postsApi = {
  getAll:  ()         => apiClient.get('/posts'),
  create:  (data)     => apiClient.post('/posts', data),
  update:  (id, data) => apiClient.put(`/posts/${id}`, data),
  delete:  (id)       => apiClient.delete(`/posts/${id}`),
};

export default apiClient;
