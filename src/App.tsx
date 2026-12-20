import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import type { CartItem, Product } from './types';

export default function App(): import("react").JSX.Element {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const handleAddToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  };

  const handleRemoveItem = (productId: number, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      <Navbar
  cartCount={cartCount}
  onOpenCart={() => setIsCartOpen(true)}
  user={user}
/>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
          <Route path="/product/:id" element={<ProductPage onAddToCart={handleAddToCart} />} />
          <Route
            path="/login"
            element={<LoginPage onLogin={(email) => setUser({ name: 'Покупатель', email })} />}
          />
          <Route
            path="/register"
            element={<RegisterPage onRegister={(name, email) => setUser({ name, email })} />}
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isAuthenticated={Boolean(user)}>
                <DashboardPage user={user} cartCount={cartCount} onLogout={() => setUser(null)} />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => {
          setCart([]);
          setIsCartOpen(false);
        }}
      />
    </div>
  );
}