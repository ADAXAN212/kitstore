import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-4xl flex-col items-center justify-center px-4 text-center">
      <p className="text-7xl font-extrabold text-emerald-400">404</p>
      <h1 className="mt-4 text-2xl font-bold text-white">
        Страница не найдена
      </h1>
      <p className="mt-2 text-slate-400">
        Проверьте адрес или вернитесь в каталог футбольных форм.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
      >
        На главную
      </Link>
    </main>
  );
}
