export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-12">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">СЕЗОН 2025/26</p>
          <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">Футбольные формы топ-клубов</h1>
          <p className="max-w-xl text-base text-slate-300">Домашние, гостевые и ретро-комплекты с быстрым выбором размера и оформлением заказа.</p>
          <a href="#catalog" className="inline-flex rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400">Перейти в каталог</a>
        </div>
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
          <img src="/images/football-hero.svg" alt="Футбольные формы топ-клубов" className="aspect-[3/2] h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
