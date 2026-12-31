// Part H1: CartContext holds one shared cart for the whole app.
// Navbar and product cards use the same cart, no prop drilling.
import { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Part H1: add one item to cart.
  function addToCart(item) {
    setCart([...cart, item]);
  }

  // Part H1: remove the item with this id from cart.
  function removeFromCart(id) {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
