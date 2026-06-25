import { useEffect, useState } from 'react';
import { productService } from '../services/productService.js';

export function useProducts(params = {}) {
  const { category = '', limit, query = '', skip = 0 } = params;
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoading(true);
      setError('');

      try {
        const data = await productService.getProducts({ category, limit, query, skip });

        if (active) {
          setProducts(data.products || []);
          setTotal(data.total || data.products?.length || 0);
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.message || 'Unable to load products.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, [category, limit, query, skip]);

  return { products, total, loading, error };
}
