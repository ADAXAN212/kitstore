import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, User } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  user: { name: string; email: string } | null;
}

export default function Navbar({ cartCount, onOpenCart, user }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip border-b border-slate-800 bg-slate-950/90 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl min-w-0 items-center justify-between gap-2 px-3 sm:px-4">
        <Link
          to="/"
          className="shrink-0 text-sm font-extrabold tracking-tight text-emerald-400 sm:text-lg"
        >
          <span className="sm:hidden">KIT STORE</span>
          <span className="hidden sm:inline">FOOTBALL KIT STORE</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm md:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? 'font-semibold text-emerald-400'
                : 'text-slate-300 transition-colors hover:text-white'
            }
          >
            Каталог
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive
                ? 'font-semibold text-emerald-400'
                : 'text-slate-300 transition-colors hover:text-white'
            }
          >
            Кабинет
          </NavLink>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <Link
            to={user ? '/dashboard' : '/login'}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 sm:px-3 sm:text-sm"
          >
            <User className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">
              {user ? user.name || 'Кабинет' : 'Войти'}
            </span>
          </Link>

          <button
            type="button"
            onClick={onOpenCart}
            className="flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-500 px-2.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400 sm:px-3.5 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Корзина</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
