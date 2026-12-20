import { X, Trash2 } from 'lucide-react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onRemoveItem: (productId: number, size: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
      <div className="w-full max-w-md bg-slate-950 text-white h-full border-l border-slate-800 p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <h2 className="text-lg font-bold">Корзина</h2>
            <button type="button" onClick={onClose} className="p-1 hover:text-emerald-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          {items.length === 0 ? (
            <p className="text-slate-400 text-sm mt-8 text-center">Корзина пока пуста.</p>
          ) : (
            <div className="mt-4 space-y-3 max-h-[65vh] overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800"
                >
                  <div>
                    <p className="font-medium text-sm">{item.product.name}</p>
                    <p className="text-xs text-slate-400">
                      Размер: {item.size} · Кол-во: {item.quantity}
                    </p>
                    <p className="text-xs text-emerald-400 mt-1">
                      ${item.product.price * item.quantity}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.product.id, item.size)}
                    className="text-slate-400 hover:text-rose-400 p-1"
                    aria-label="Удалить товар"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-base font-bold">
            <span>Итого</span>
            <span className="text-emerald-400">${total}</span>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearCart}
              className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 transition"
            >
              Оформить заказ
            </button>
          )}
        </div>
      </div>
    </div>
  );
}