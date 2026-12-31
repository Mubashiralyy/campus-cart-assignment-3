// Part H1: CartContext + CartProvider. This file holds the ONE
// shared cart for the whole app. App (Part H1/I2) wraps every page
// in CartProvider, so Navbar (Part H2) can read the count and
// ProductCard clicks (Part F2) can add items, without passing the
// cart down as props through every component in between.
// Context solves prop-drilling: Navbar, product cards and the cart page
// all read/update the same cart without passing props through every level.
// One limitation: every consumer re-renders when the context value changes,
// so it does not suit very large or frequently changing state.
import { createContext, useState } from 'react';

// createContext makes the shared box. Components read it with
// useContext(CartContext), like Navbar does in Part H2.
export const CartContext = createContext();

// CartProvider owns the cart state and shares it with everything
// inside it (children = Navbar and the current page).
export function CartProvider({ children }) {
  // cart starts empty; setCart replaces it with a new array.
  const [cart, setCart] = useState([]);

  // Part H1: add one product. We make a NEW array with the old
  // items plus the new one, because React detects state change
  // by seeing a new array, not by editing the old one.
  function addToCart(item) {
    setCart((prevCart) => [...prevCart, item]);
  }

  // Part H1: remove the item with this id. filter keeps every
  // item whose id is different from the one being removed.
  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  return (
    // value is what useContext gives to Navbar and ProductsPage:
    // the cart itself plus the two functions to change it.
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
