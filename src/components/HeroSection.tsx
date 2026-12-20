import heroImg from '../assets/hero.png';

interface HeroSectionProps {
  onScrollToCatalog: () => void;
}

export default function HeroSection({ onScrollToCatalog }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-3">
            Сезон 2025/26
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Футбольные формы топ-клубов
          </h1>
          <p className="text-slate-300 mb-6 leading-relaxed">
            Домашние, гостевые и ретро-комплекты с быстрым выбором размера и оформлением заказа.
          </p>
          <button
            type="button"
            onClick={onScrollToCatalog}
            className="px-5 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 transition"
          >
            Перейти в каталог
          </button>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
          <img
            src={heroImg}
            alt="Футбольная форма"
            className="w-full h-80 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
