import { useRef, useState } from 'react';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import type { Product } from '../types';
interface HomePageProps {
  onAddToCart: (product: Product, size: string) => void;
}

const categories: Array<'All' | Product['category']> = ['All', 'Home', 'Away', 'Third', 'Retro'];

export default function HomePage({ onAddToCart }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Product['category']>('All');
  const [query, setQuery] = useState('');
  const catalogRef = useRef<HTMLElement | null>(null);

  const filtered = products.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.team.toLowerCase().includes(q) ||
      item.season.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <HeroSection onScrollToCatalog={scrollToCatalog} />

      <section ref={catalogRef} className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {cat === 'All' ? 'Все' : cat}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по клубу или сезону..."
            className="w-full md:w-72 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-emerald-500"
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-slate-400 text-center py-12">По вашему запросу формы не найдены.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}