import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products';
import type { Product } from '../types';

interface ProductPageProps {
  onAddToCart: (product: Product, size: string) => void;
}

const SIZES = ['S', 'M', 'L', 'XL'];

export default function ProductPage({ onAddToCart }: ProductPageProps) {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('L');
  const [added, setAdded] = useState(false);

  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-slate-300">
        <p className="text-lg font-semibold mb-4">Товар не найден</p>
        <Link to="/" className="text-emerald-400 hover:underline">
          ← Вернуться в каталог
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 text-white">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors mb-8"
      >
        ← Назад в каталог
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="w-full overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[520px] sm:h-[600px] object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="flex flex-col justify-center space-y-6">
          <div>
            <p className="text-sm font-medium text-emerald-400 uppercase tracking-wider">
              {product.team} • {product.season}
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
              {product.name}
            </h1>
            <p className="mt-4 text-3xl font-bold text-emerald-400">
              {product.price} сом
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-slate-300">Выберите размер</p>
            <div className="flex flex-wrap gap-3">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-5 py-2.5 rounded-xl font-semibold text-sm border transition-all ${
                    selectedSize === size
                      ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                      : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-emerald-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base transition-colors"
          >
            {added ? '✓ Добавлено в корзину' : 'Добавить в корзину'}
          </button>

          <p className="text-sm text-slate-400 leading-relaxed">
            Категория: <span className="text-slate-200">{product.category}</span>
          </p>
        </div>
      </div>
    </main>
  );
}