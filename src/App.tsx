import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Shipping from './pages/Shipping';
import ProductsInfo from './pages/ProductsInfo';
import Login from './pages/login';
import Register from './pages/register';
import About from './pages/about';
import Cart from './pages/cart';
import Checkout from './pages/Checkout';
import Warranty from './pages/Warranty';
import { CartProvider, useCart } from './contexts/CartContext';
import type { StoreProduct } from './types/cart';

function AppContent() {
  const { addProductToCart, cartCount } = useCart();

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try { return localStorage.getItem('hydra_dark') === 'true'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try { localStorage.setItem('hydra_dark', String(darkMode)); } catch { /* Storage may be unavailable. */ }
  }, [darkMode]);

  const handleAddToCart = (product: StoreProduct) => {
    addProductToCart(product);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100 min-h-screen flex flex-col transition-colors">
      <Header
        cartCount={cartCount}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      <Routes>
        <Route path="/" element={<Home addToCart={handleAddToCart} />} />
        <Route path="/products" element={<Products addToCart={handleAddToCart} />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/products-info/:id" element={<ProductsInfo addToCart={handleAddToCart} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/warranty" element={<Warranty />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </CartProvider>
  );
}
