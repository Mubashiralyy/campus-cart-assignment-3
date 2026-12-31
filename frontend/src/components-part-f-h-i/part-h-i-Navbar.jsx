// Part H2 + I2: Navbar, the top bar shown on every page.
// Part H2: it reads the shared cart from CartContext with
// useContext, so the cart count is always correct without anyone
// passing props to it. Part I2: its Link elements change the page
// (route) without reloading the whole page.
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context-part-h/part-h-CartContext';

function Navbar() {
  // Part H2: useContext reads the value CartProvider (Part H1)
  // is sharing. When addToCart changes the cart, this re-renders.
  const { cart } = useContext(CartContext);

  return (
    <nav>
      {/* Part I2: Link to "/" opens ProductsPage, Link to "/sell"
          opens SellForm. These match the routes in App (Part I2). */}
      <Link to="/">Campus Cart</Link>
      <Link to="/sell">Sell</Link>
      {/* cart.length = number of items added so far. */}
      <span>Cart: {cart.length}</span>
    </nav>
  );
}

export default Navbar;
