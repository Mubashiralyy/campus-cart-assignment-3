// Part G2: ProductsPage, the home page (route "/" in App, Part I2).
// Flow on this page: useProducts (Part G1) fetches products from
// the NestJS API, this page shows Loading or Error while waiting,
// then ProductList (Part F3) draws one ProductCard (Part F2) per
// product. Clicking Add to Cart calls addToCart from context
// (Part H1), and Navbar (Part H2) count updates by itself.
import { useContext } from 'react';
import useProducts from '../hooks-part-g/part-g-useProducts';
import ProductList from '../components-part-f-h-i/part-f-ProductList';
import { CartContext } from '../context-part-h/part-h-CartContext';

function ProductsPage() {
  // Part G2: call the hook with the API address. It returns the
  // products plus loading/error flags for the three page states.
  const { products, loading, error } = useProducts(
    'http://localhost:3000/products',
  );
  // Part H1/H2: take addToCart from the shared cart context and
  // pass it down to ProductList as onAdd.
  const { addToCart } = useContext(CartContext);

  // While the fetch is running show Loading; if it failed show
  // the error; only when data arrived do we show the list below.
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  // Data is ready: ProductList (Part F3) renders the cards, and
  // onAdd connects each card button to the shared cart.
  return <ProductList products={products} onAdd={addToCart} />;
}

export default ProductsPage;
