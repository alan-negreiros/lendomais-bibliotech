import axios from 'axios';

// Ordem: valor definido em execução (contêiner), valor do build (Vite), padrão local.
const configuredUrl =
  window.__ENV__?.VITE_API_URL ||
  import.meta.env.VITE_API_URL ||
  'http://localhost:3001';

// Aceita a URL da API com ou sem o sufixo /api
const baseURL = `${configuredUrl.replace(/\/+$/, '').replace(/\/api$/, '')}/api`;

const api = axios.create({ baseURL });

export const bookService = {
  async getAll() {
    const response = await api.get('/books');
    return response.data;
  },

  async getById(id) {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },

  async create(bookData) {
    const response = await api.post('/books', bookData);
    return response.data;
  },

  async update(id, bookData) {
    const response = await api.put(`/books/${id}`, bookData);
    return response.data;
  },

  async remove(id) {
    await api.delete(`/books/${id}`);
  },
};

