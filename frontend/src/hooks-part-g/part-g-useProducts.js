// Part G1: useProducts custom hook. A custom hook is reusable
// logic taken out of a component. This one does the whole job of
// loading products: ProductsPage (Part G2) calls
// useProducts('http://localhost:3000/products') and gets back
// { products, loading, error }. The fetch hits the controller
// GET /products (Part B1), which returns database rows as JSON.
import { useEffect, useState } from 'react';

function useProducts(url) {
  // Three states the page needs: the data, whether we are still
  // waiting, and any error message to show instead of the list.
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect runs AFTER the component first appears on screen,
  // which is the right time to start fetching from the API.
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        // GET request to the NestJS API. signal lets us cancel it.
        const response = await fetch(url, { signal: controller.signal });
        // response.ok is false for HTTP errors like 404 or 500;
        // turn that into an error the page can display (Part G2).
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        // Convert the JSON reply into a JavaScript array and store
        // it; ProductsPage then re-renders with the product list.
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
  // Part G3: [] runs once on mount, [url] runs on mount and
  // whenever url changes, no array runs after every render.

  // Hand the three states back to the component using this hook.
  return { products, loading, error };
}

export default useProducts;
