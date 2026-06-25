import { api } from './api.js';

const DEFAULT_LIMIT = 100;

export const productService = {
  async getProducts({ limit = DEFAULT_LIMIT, skip = 0, query = '', category = '' } = {}) {
    if (query) {
      const { data } = await api.get('/products/search', {
        params: { q: query, limit, skip },
      });

      return data;
    }

    if (category && category !== 'all') {
      const { data } = await api.get(`/products/category/${category}`, {
        params: { limit, skip },
      });

      return data;
    }

    const { data } = await api.get('/products', {
      params: { limit, skip },
    });

    return data;
  },

  async getProductById(id) {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },

  async getCategories() {
    const { data } = await api.get('/products/categories');
    return data;
  },

  async getRelatedProducts(category, currentProductId) {
    if (!category) {
      return [];
    }

    const { data } = await api.get(`/products/category/${category}`, {
      params: { limit: 8 },
    });

    return (data.products || []).filter((product) => product.id !== Number(currentProductId)).slice(0, 4);
  },
};
