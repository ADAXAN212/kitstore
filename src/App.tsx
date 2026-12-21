import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage, { type AuthUser } from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import type { Product } from './types';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

const USER_STORAGE_KEY = 'football_kit_store_user';
const CART_STORAGE_KEY = 'football_kit_store_cart';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [user, setUser] = useState<AuthUser | null>(() =>
    readStorage<AuthUser | null>(USER_STORAGE_KEY, null)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Игнорируем ошибки доступа к storage
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Игнорируем ошибки доступа к storage
    }
  }, [cart]);

  const handleAddToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size
      );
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

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#060913] text-white">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        user={user}
      />

      <Routes>
        <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
        <Route path="/login" element={<LoginPage onLogin={setUser} />} />
        <Route
          path="/dashboard"
          element={
            user ? (
              <main className="mx-auto max-w-4xl px-4 py-12">
                <h1 className="text-2xl font-bold">Личный кабинет</h1>
                <p className="mt-2 text-slate-300">Пользователь: {user.name}</p>
                <p className="text-sm text-slate-400">E-mail: {user.email}</p>
                <button
                  type="button"
                  onClick={() => setUser(null)}
                  className="mt-6 rounded-xl border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
                >
                  Выйти
                </button>
              </main>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
          <div className="flex h-full w-full max-w-sm flex-col bg-slate-950 p-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold">Корзина ({cartCount})</h2>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="text-sm text-slate-400 hover:text-white"
              >
                Закрыть
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-sm text-slate-400">Корзина пуста</p>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-sm"
                  >
                    <div className="font-medium">{item.product.name}</div>
                    <div className="text-slate-400">
                      Размер: {item.size} · Кол-во: {item.quantity}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
