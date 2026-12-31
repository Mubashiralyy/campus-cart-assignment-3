// Part F3: ProductList. ProductsPage (Part G2) gives this component
// the products array fetched from the NestJS API, plus the onAdd
// function. This component turns that array into a grid of
// ProductCard components (Part F2), one card per product.
import ProductCard from './part-f-ProductCard';

// products = array from the API. onAdd = addToCart from context
// (Part H1), passed down through ProductsPage.
function ProductList({ products, onAdd }) {
  return (
    <div>
      {/* map loops over the array; for each product we return one
          ProductCard. key={product.id} gives React a unique id for
          each card so it can update the list correctly. */}
      {products.map((product) => (
        <ProductCard
          key={product.id}
          title={product.title}
          price={product.price}
          imageUrl={product.imageUrl}
          // Wrap in an arrow function so onAdd runs on click with
          // THIS product, not immediately while rendering.
          onAdd={() => onAdd(product)}
        />
      ))}
    </div>
  );
}

export default ProductList;
