// Part (f)(ii): reusable ProductCard with destructured props.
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
