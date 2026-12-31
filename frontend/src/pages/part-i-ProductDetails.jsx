// Part (i)(ii): ProductDetails reads the :id route param with useParams.
import { useParams } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams();
  return <h2>Product {id}</h2>;
}

export default ProductDetails;
