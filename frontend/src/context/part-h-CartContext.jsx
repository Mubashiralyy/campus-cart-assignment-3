// Part (h)(i): CartContext + CartProvider.
// Context solves prop-drilling: Navbar, product cards and the cart page
// all read/update the same cart without passing props through every level.
// One limitation: every consumer re-renders when the context value changes,
// so it does not suit very large or frequently changing state.
import { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(item) {
    setCart((prevCart) => [...prevCart, item]);
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
