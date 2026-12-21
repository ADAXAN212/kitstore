import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export interface AuthUser {
  name: string;
  email: string;
}

interface LoginPageProps {
  onLogin: (user: AuthUser) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(normalizedEmail)) {
      setError('Введите корректный e-mail (например, user@mail.com)');
      return;
    }

    if (password.trim().length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      return;
    }

    const nameFromEmail = normalizedEmail.split('@')[0] || 'Пользователь';
    onLogin({
      name: nameFromEmail,
      email: normalizedEmail,
    });
    navigate('/dashboard', { replace: true });
  };

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 p-6 text-white shadow-xl">
        <h1 className="text-2xl font-bold">Вход в аккаунт</h1>
        <p className="mt-1 text-sm text-slate-400">
          Войдите, чтобы открыть личный кабинет и сохранить заказы.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-slate-300">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm text-slate-300">
              Пароль
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Минимум 6 символов"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
          >
            Войти
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link to="/" className="text-sm text-slate-400 hover:text-emerald-400">
            Вернуться в каталог
          </Link>
        </div>
      </div>
    </main>
  );
}
