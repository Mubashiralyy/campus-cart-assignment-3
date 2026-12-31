// Part G1: useProducts is a custom hook. It loads products
// from the API and gives back products, loading and error.
import { useEffect, useState } from 'react';

function useProducts(url) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      }
      setLoading(false);
    }

    fetchProducts();

    // Cleanup: cancel request if page closes.
    return () => controller.abort();
  }, [url]);
  // Part G3: [] = run once, [url] = run when url changes,
  // no array = run after every render.

  return { products, loading, error };
}

export default useProducts;
