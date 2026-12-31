// Part I2: ProductDetails, the page for ONE product.
// App (Part I2) defines its route as /products/:id, so visiting
// /products/5 opens this page. The :id part of the URL is read
// here with useParams; that id is the same product id the backend
// uses in GET /products/:id (Part B1).
import { useParams } from 'react-router-dom';

function ProductDetails() {
  // useParams returns the route values; here id is the text after
  // /products/ in the URL, e.g. "5" for /products/5.
  const { id } = useParams();
  return <h2>Product {id}</h2>;
}

export default ProductDetails;
