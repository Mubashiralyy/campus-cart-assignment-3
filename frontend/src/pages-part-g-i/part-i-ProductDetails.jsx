// Part I2: ProductDetails page for one product.
// useParams reads the id from URL, e.g. /products/5 gives id 5.
import { useParams } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams();
  return <h2>Product {id}</h2>;
}

export default ProductDetails;
