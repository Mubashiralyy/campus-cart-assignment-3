// Part (g)(ii): ProductsPage uses the useProducts hook.
import { useContext } from 'react';
import useProducts from '../hooks/part-g-useProducts';
import ProductList from '../components/part-f-ProductList';
import { CartContext } from '../context/part-h-CartContext';

function ProductsPage() {
  const { products, loading, error } = useProducts(
    'http://localhost:3000/products',
  );
  const { addToCart } = useContext(CartContext);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return <ProductList products={products} onAdd={addToCart} />;
}

export default ProductsPage;
