// Part F3: ProductList gets the products array and shows
// one ProductCard for each product using map.
import ProductCard from './part-f-ProductCard';

function ProductList({ products, onAdd }) {
  return (
    <div>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          title={product.title}
          price={product.price}
          imageUrl={product.imageUrl}
          onAdd={() => onAdd(product)}
        />
      ))}
    </div>
  );
}

export default ProductList;
