import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, ShoppingCart, Trash2, X } from 'lucide-react';
import { CartItem } from '../types/store';
import { formatARS } from '../utils/format';
import { ImageWithFallback } from './ImageWithFallback';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 bg-dark-background/80 backdrop-blur-[2px]"
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-cart-title"
        className="fixed top-0 right-0 z-50 h-dvh w-full max-w-md bg-dark-surface-container-low border-l border-dark-outline-variant flex flex-col justify-between shadow-2xl"
      >
        <header className="flex items-center justify-between p-4 border-b border-dark-outline-variant">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-electric-blue" aria-hidden="true" />
            <h2 id="drawer-cart-title" className="font-headline text-lg font-semibold text-dark-on-surface">
              Tu carrito (<span className="tabular-nums">{totalItems}</span>)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:border-electric-blue transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-12">
              <ShoppingCart className="w-10 h-10 text-dark-outline" aria-hidden="true" />
              <p className="text-[15px] text-dark-on-surface-variant">Tu carrito está vacío.</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartKey}
                className="flex items-center gap-3 p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded object-cover shrink-0 bg-dark-surface-container-low"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <span className="font-medium text-[14px] text-dark-on-surface truncate">
                    {item.name}
                  </span>
                  <span className="text-[13px] text-dark-on-surface-variant font-mono tabular-nums">
                    {formatARS(item.price)}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.cartKey, -1)}
                    aria-label={`Restar unidad de ${item.name}`}
                    className="w-7 h-7 rounded border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:border-electric-blue inline-flex items-center justify-center"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-xs font-mono tabular-nums">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.cartKey, 1)}
                    aria-label={`Sumar unidad de ${item.name}`}
                    className="w-7 h-7 rounded border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:border-electric-blue inline-flex items-center justify-center"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.cartKey)}
                    aria-label={`Quitar ${item.name}`}
                    className="ml-1 w-7 h-7 rounded text-dark-outline hover:text-dark-error inline-flex items-center justify-center"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="p-4 border-t border-dark-outline-variant bg-dark-surface-container flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[15px] text-dark-on-surface-variant">Subtotal</span>
            <span className="font-headline text-2xl font-bold text-dark-on-surface tabular-nums">
              {formatARS(subtotal)}
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onProceedToCheckout}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span>Finalizar compra</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <p className="text-center text-xs text-dark-outline">
            Checkout seguro conectado a Tiendanube
          </p>
        </footer>
      </aside>
    </>
  );
}
