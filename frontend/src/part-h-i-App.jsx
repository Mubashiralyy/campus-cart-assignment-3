// Part H1 + I2: App, the root component of the React app.
// Part I2 routes: "/" ProductsPage, "/products/:id" ProductDetails,
// "/sell" SellForm. Navigation happens without full-page reloads (SPA).
// CartProvider wraps everything so Navbar and pages share one cart (Part H).
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components-part-f-h-i/part-h-i-Navbar';
import ProductsPage from './pages-part-g-i/part-g-ProductsPage';
import ProductDetails from './pages-part-g-i/part-i-ProductDetails';
import SellForm from './components-part-f-h-i/part-i-SellForm';
import { CartProvider } from './context-part-h/part-h-CartContext';

function App() {
  // Structure: CartProvider (Part H1) wraps everything so Navbar
  // and all pages share one cart. BrowserRouter + Routes (Part I2)
  // decide which page component to show for the current URL,
  // without reloading the page (this is what makes it an SPA).
  return (
    <CartProvider>
      <BrowserRouter>
        {/* Navbar sits outside Routes, so it stays visible on
            every page while only the page below it changes. */}
        <Navbar />
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/sell" element={<SellForm />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
