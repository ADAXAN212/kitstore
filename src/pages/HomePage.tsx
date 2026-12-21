import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import type { Product } from '../types';

interface HomePageProps {
  onAddToCart: (product: Product, size: string) => void;
}

const CATEGORIES = ['Р’СЃРµ', 'Home', 'Away', 'Third', 'Retro'] as const;

export default function HomePage({ onAddToCart }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Р’СЃРµ');
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Р’СЃРµ' ||
        item.category?.toLowerCase() === selectedCategory.toLowerCase();

      const matchesSearch =
  !query ||
  item.name?.toLowerCase().includes(query) ||
  item.team?.toLowerCase().includes(query) ||
  item.season?.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  return (
    <main className="w-full max-w-full overflow-x-clip">
      <HeroSection onScrollToCatalog={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}/>

      <section
        id="catalog"
        className="mx-auto max-w-6xl px-3 py-10 sm:px-4 sm:py-14"
      >
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="РџРѕРёСЃРє РїРѕ РєР»СѓР±Сѓ РёР»Рё СЃРµР·РѕРЅСѓ..."
              className="w-full rounded-xl border border-emerald-500/60 bg-slate-900 py-2 pl-3.5 pr-9 text-sm text-white placeholder-slate-400 outline-none focus:border-emerald-400"
            />

{search && (
  <button
    type="button"
    onClick={() => setSearch('')}
    aria-label="РћС‡РёСЃС‚РёС‚СЊ РїРѕРёСЃРє"
    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-white"
  >
    <X className="h-4 w-4" />
  </button>
)}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 py-14 text-center">
            <p className="text-base font-medium text-slate-300">
              РќРёС‡РµРіРѕ РЅРµ РЅР°Р№РґРµРЅРѕ
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('Р’СЃРµ');
              }}
              className="mt-3 rounded-lg bg-emerald-500 px-4 py-1.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              РЎР±СЂРѕСЃРёС‚СЊ С„РёР»СЊС‚СЂС‹
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
