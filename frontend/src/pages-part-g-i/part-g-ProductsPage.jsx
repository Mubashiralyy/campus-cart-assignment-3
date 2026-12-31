// Part G2: ProductsPage is the home page.
// It loads products with useProducts and shows the list.
import { useContext } from 'react';
import useProducts from '../hooks-part-g/part-g-useProducts';
import ProductList from '../components-part-f-h-i/part-f-ProductList';
import { CartContext } from '../context-part-h/part-h-CartContext';

function ProductsPage() {
  const { products, loading, error } = useProducts(
    'http://localhost:3000/products',
  );
  const { addToCart } = useContext(CartContext);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>Error: {error}</p>;
  }

  return <ProductList products={products} onAdd={addToCart} />;
}

export default ProductsPage;
