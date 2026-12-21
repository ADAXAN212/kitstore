import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: string) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const defaultSize = product.sizes?.[0] ?? 'M';

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 shadow-lg transition-all hover:-translate-y-1 hover:border-emerald-500/60">
      <Link
        to={`/product/${product.id}`}
        className="relative block h-80 sm:h-96 w-full overflow-hidden bg-slate-950"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span>{product.team}</span>
            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-slate-300">
              {product.category}
            </span>
          </div>
          <Link to={`/product/${product.id}`}>
            <h2 className="mt-2 text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
              {product.name}
            </h2>
          </Link>
          <p className="mt-1 text-sm text-slate-400">{product.season}</p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
          <span className="text-2xl font-extrabold text-emerald-400">
            ${product.price}
          </span>
          <button
            type="button"
            onClick={() => onAddToCart(product, defaultSize)}
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
          >
            В корзину ({defaultSize})
          </button>
        </div>
      </div>
    </article>
  );
}
