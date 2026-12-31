// Part H1 + I2: App is the main React component.
// CartProvider shares the cart, Routes decide which page to show.
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components-part-f-h-i/part-h-i-Navbar';
import ProductsPage from './pages-part-g-i/part-g-ProductsPage';
import ProductDetails from './pages-part-g-i/part-i-ProductDetails';
import SellForm from './components-part-f-h-i/part-i-SellForm';
import { CartProvider } from './context-part-h/part-h-CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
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
