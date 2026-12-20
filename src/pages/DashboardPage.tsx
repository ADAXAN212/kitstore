interface DashboardPageProps {
  user: { name: string; email: string } | null;
  cartCount: number;
  onLogout: () => void;
}

export default function DashboardPage({ user, cartCount, onLogout }: DashboardPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-14 text-white space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Личный кабинет</h1>
          <p className="text-slate-400 text-sm mt-1">
            {user?.name ?? 'Покупатель'} · {user?.email ?? ''}
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="px-4 py-2 rounded-xl bg-slate-800 text-sm hover:bg-slate-700 transition"
        >
          Выйти
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400">Товаров в корзине</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{cartCount}</p>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400">Статус аккаунта</p>
          <p className="text-2xl font-bold text-white mt-1">Активен</p>
        </div>
      </div>
    </div>
  );
}