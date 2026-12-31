// Part H2 + I2: Navbar is the top bar on every page.
// It reads the cart from context and shows how many items are in it.
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context-part-h/part-h-CartContext';

function Navbar() {
  // Part H2: get cart from shared context, no props needed.
  const { cart } = useContext(CartContext);

  return (
    <nav>
      {/* Part I2: Link changes page without reloading. */}
      <Link to="/">Campus Cart</Link>
      <Link to="/sell">Sell</Link>
      <span>Cart: {cart.length}</span>
    </nav>
  );
}

export default Navbar;
