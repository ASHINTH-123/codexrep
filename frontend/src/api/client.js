import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api',
  timeout: 30000
});

export function searchProducts(query) {
  return client.post('/search', { query });
}

export function fetchProduct(payload) {
  return client.post('/product', payload);
}
