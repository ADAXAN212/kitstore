import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: string) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const defaultSize = product.sizes[0] ?? 'L';

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden flex flex-col">
      <Link to={`/product/${product.id}`} className="block h-56 overflow-hidden bg-slate-950">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </Link>

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>{product.team}</span>
            <span>{product.category}</span>
          </div>
          <Link to={`/product/${product.id}`} className="font-semibold text-white hover:text-emerald-400 transition">
            {product.name}
          </Link>
          <p className="text-xs text-slate-400 mt-1">Сезон {product.season}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-emerald-400">${product.price}</span>
          <button
            type="button"
            onClick={() => onAddToCart(product, defaultSize)}
            className="px-3.5 py-2 rounded-lg bg-emerald-500 text-slate-950 text-sm font-semibold hover:bg-emerald-400 transition"
          >
            В корзину ({defaultSize})
          </button>
        </div>
      </div>
    </div>
  );
}
