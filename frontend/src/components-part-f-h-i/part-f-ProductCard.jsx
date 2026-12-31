// Part F2: ProductCard. This is one product box on the home page:
// image, title, price and an Add to Cart button. It is reusable:
// ProductList (Part F3) renders one card for every product, passing
// different props each time. The card owns no state; it only shows
// what it receives and reports the button click through onAdd.
// Props are destructured: title, price and imageUrl are the data to
// show, onAdd is the function to call when the button is clicked
// (it comes from CartContext addToCart, Part H1, via ProductsPage).
function ProductCard({ title, price, imageUrl, onAdd }) {
  // className="card" applies the CSS card style (in JSX we write
  // className, not class).
  return (
    <div className="card">
      <img src={imageUrl} alt={title} />
      <h3>{title}</h3>
      <p>PKR {price}</p>
      {/* Clicking calls onAdd, which adds this product to the
          shared cart (Part H1); Navbar count updates automatically. */}
      <button onClick={onAdd}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
