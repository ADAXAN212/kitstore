import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, User } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  user: { name: string; email: string } | null;
}

export default function Navbar({ cartCount, onOpenCart, user }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur border-b border-slate-800 text-white">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="font-extrabold tracking-tight text-lg text-emerald-400">
          FOOTBALL KIT STORE
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'text-emerald-400 font-semibold' : 'text-slate-300 hover:text-white'
            }
          >
            Каталог
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? 'text-emerald-400 font-semibold' : 'text-slate-300 hover:text-white'
            }
          >
            Кабинет
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={user ? '/dashboard' : '/login'}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-200 hover:border-emerald-400 transition"
          >
            <User className="w-4 h-4" />
            <span>{user ? user.name : 'Войти'}</span>
          </Link>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Корзина</span>
            {cartCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-slate-950 text-emerald-400 text-[11px] font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
