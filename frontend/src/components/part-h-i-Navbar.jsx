// Part (h)(ii) + (i)(ii): Navbar reads the cart with useContext
// and holds the two router Link elements.
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/part-h-CartContext';

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav>
      <Link to="/">Campus Cart</Link>
      <Link to="/sell">Sell</Link>
      <span>Cart: {cart.length}</span>
    </nav>
  );
}

export default Navbar;
