// Part (g)(i): useProducts custom hook, React talking to the NestJS API.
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
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
    // Cleanup: cancel the request if the component unmounts.
    return () => controller.abort();
  }, [url]);
  // Part (g)(iii): [] runs once on mount, [url] runs on mount and
  // whenever url changes, no array runs after every render.

  return { products, loading, error };
}

export default useProducts;
