// Part F2: ProductCard shows one product: image, title, price, button.
// ProductList makes one card for every product.
function ProductCard({ title, price, imageUrl, onAdd }) {
  return (
    <div className="card">
      <img src={imageUrl} alt={title} />
      <h3>{title}</h3>
      <p>PKR {price}</p>
      <button onClick={onAdd}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
