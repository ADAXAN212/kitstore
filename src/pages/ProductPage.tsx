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
        <p className="text-lg font-semibold mb-4">РўРѕРІР°СЂ РЅРµ РЅР°Р№РґРµРЅ</p>
        <Link to="/" className="text-emerald-400 hover:underline">
          Р’РµСЂРЅСѓС‚СЊСЃСЏ РІ РєР°С‚Р°Р»РѕРі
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
    <div className="max-w-5xl mx-auto px-4 py-10 text-white grid md:grid-cols-2 gap-8">
      <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center p-6">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-96 w-full object-contain"
        />
      </div>

      <div className="space-y-5">
        <div>
          <p className="text-xs uppercase tracking-wider text-emerald-400">
            {product.name}
          </p>
          <h1 className="text-2xl font-bold mt-1">{product.name}</h1>
          <p className="text-2xl font-extrabold text-emerald-400 mt-3">${product.price}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400 mb-2">Р Р°Р·РјРµСЂ</p>
          <div className="flex gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold border transition ${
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
          className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition"
        >
          {added ? `Р”РѕР±Р°РІР»РµРЅРѕ (${selectedSize})` : `Р”РѕР±Р°РІРёС‚СЊ РІ РєРѕСЂР·РёРЅСѓ (${selectedSize})`}
        </button>
      </div>
    </div>
  );
}