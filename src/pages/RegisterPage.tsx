import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface RegisterPageProps {
  onRegister: (name: string, email: string) => void;
}

export default function RegisterPage({ onRegister }: RegisterPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onRegister(name.trim() || 'Покупатель', email.trim() || 'fan@football-kit.store');
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 text-white">
      <h1 className="text-2xl font-bold mb-6">Регистрация</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Имя"
          className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Пароль"
          className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
        />
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 transition"
        >
          Создать аккаунт
        </button>
        <p className="text-xs text-slate-400 text-center">
          Уже есть аккаунт?{' '}
          <Link to="/login" className="text-emerald-400 hover:underline">
            Войти
          </Link>
        </p>
      </form>
    </div>
  );
}
