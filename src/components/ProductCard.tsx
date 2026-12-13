import { ShoppingCart } from 'lucide-react';
import { Product } from '../types/store';
import { formatARS } from '../utils/format';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductCardProps {
  product: Product;
  showCategory?: boolean;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({
  product,
  showCategory = false,
  onSelectProduct,
  onAddToCart,
}: ProductCardProps) {
  const isOut = product.stockCount <= 0;

  return (
    <article className="h-full rounded-xl bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-electric-blue">
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="relative bg-dark-surface-container aspect-[4/3] overflow-hidden w-full text-left focus-visible:outline-2 focus-visible:outline-electric-blue"
      >
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          fallbackLabel={product.name}
          className="w-full h-full object-cover transition-transform duration-200 hover:scale-[1.02]"
        />
        <span
          className={`absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${
            isOut
              ? 'bg-dark-error-container text-dark-on-error-container'
              : 'bg-success-container text-on-success-container'
          }`}
        >
          {isOut ? 'Sin stock' : product.stockLabel}
        </span>
      </button>

      <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
        <header className="flex flex-col gap-1">
          {showCategory && (
            <span className="text-xs font-medium text-dark-secondary">{product.category}</span>
          )}
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-left font-semibold text-[18px] leading-[24px] text-dark-on-surface hover:text-dark-primary transition-colors"
          >
            {product.name}
          </button>
          <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
            {product.subtitle}
          </p>
        </header>

        <footer className="pt-2 flex flex-col gap-3">
          <p className="font-headline text-2xl font-bold text-dark-on-surface tabular-nums">
            {formatARS(product.price)}
          </p>
          <button
            type="button"
            disabled={isOut}
            onClick={() => onAddToCart(product)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
            <span>{isOut ? 'Sin stock' : 'Agregar al carrito'}</span>
          </button>
        </footer>
      </div>
    </article>
  );
}
