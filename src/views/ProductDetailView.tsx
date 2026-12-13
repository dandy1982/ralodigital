import { useEffect, useState } from 'react';
import {
  Cable,
  ChevronRight,
  FileText,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Store,
  Truck,
} from 'lucide-react';
import { Product, ProductCategory, ViewId } from '../types/store';
import { buildWhatsAppUrl, formatARS } from '../utils/format';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  onNavigate: (view: ViewId) => void;
  onSelectCategory: (cat: ProductCategory | 'Todos') => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (
    product: Product,
    qty?: number,
    variantLabel?: string,
    overridePrice?: number
  ) => void;
}

export function ProductDetailView({
  product,
  allProducts,
  onNavigate,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
}: ProductDetailViewProps) {
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(gallery[0]);
  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0 ? product.colors[0] : ''
  );
  const [selectedCapacity, setSelectedCapacity] = useState(
    product.capacities && product.capacities.length > 0 ? product.capacities[0].label : ''
  );
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const nextGallery =
      product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
    setActiveImage(nextGallery[0]);
    setSelectedColor(product.colors && product.colors.length > 0 ? product.colors[0] : '');
    setSelectedCapacity(
      product.capacities && product.capacities.length > 0 ? product.capacities[0].label : ''
    );
    setQty(1);
  }, [product]);

  const capacityDelta =
    product.capacities?.find((c) => c.label === selectedCapacity)?.priceDelta ?? 0;
  const unitPrice = Math.max(0, product.price + capacityDelta);

  const relatedProducts = allProducts
    .filter((p) => p.published && p.id !== product.id)
    .slice(0, 3);

  const handleAddMain = () => {
    const parts = [selectedCapacity, selectedColor].filter(Boolean);
    const variantLabel = parts.length > 0 ? parts.join(' · ') : undefined;
    onAddToCart(product, qty, variantLabel, unitPrice);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 pb-4">
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-1.5 text-[13px] text-dark-on-surface-variant"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-dark-primary transition-colors"
          >
            Inicio
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-dark-outline" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onSelectCategory('Todos')}
            className="hover:text-dark-primary transition-colors"
          >
            Catálogo
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-dark-outline" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onSelectCategory(product.category)}
            className="hover:text-dark-primary transition-colors"
          >
            {product.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-dark-outline" aria-hidden="true" />
          <span className="text-dark-on-surface font-medium">{product.name}</span>
        </nav>
      </div>

      {/* Product Hero: Gallery + Purchase Panel */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-4 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden aspect-square">
              <ImageWithFallback
                src={activeImage}
                alt={product.name}
                fallbackLabel={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    aria-label={`Vista ${idx + 1} de ${product.name}`}
                    className={`rounded-xl overflow-hidden bg-dark-surface-container aspect-square transition-colors ${
                      activeImage === imgUrl
                        ? 'border-2 border-electric-blue'
                        : 'border border-dark-outline-variant hover:border-electric-blue'
                    }`}
                  >
                    <ImageWithFallback
                      src={imgUrl}
                      alt={`${product.name} vista ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Purchase Module */}
          <div className="lg:col-span-6 rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-medium ${
                  product.stockCount > 0
                    ? 'bg-success-container text-on-success-container'
                    : 'bg-dark-error-container text-dark-on-error-container'
                }`}
              >
                {product.stockCount > 0 ? `${product.stockLabel} · Entrega inmediata` : 'Sin stock'}
              </span>
              <span className="font-mono text-xs text-dark-outline tabular-nums">
                SKU: {product.sku}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <h1 className="font-headline text-[28px] lg:text-[32px] leading-[36px] font-bold text-dark-on-surface">
                {product.name}
              </h1>
              <p className="text-[15px] leading-[22px] text-dark-on-surface-variant">
                {product.description || product.subtitle}
              </p>
            </div>

            {/* Price & Installments */}
            <div className="p-4 rounded-xl bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1.5">
              <div className="flex flex-wrap items-baseline gap-4">
                <span className="font-headline text-[32px] leading-[38px] font-extrabold text-dark-on-surface tabular-nums">
                  {formatARS(unitPrice)}
                </span>
                <span className="font-semibold text-sm text-on-success-container tabular-nums">
                  10% OFF transferencia: {formatARS(unitPrice * 0.9)}
                </span>
              </div>
              <p className="text-[13px] text-dark-on-surface-variant tabular-nums">
                Hasta 6 cuotas sin interés de {formatARS(unitPrice / 6)} con tarjetas bancarias.
              </p>
            </div>

            {/* Variant: Color */}
            {product.colors && product.colors.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-dark-on-surface">
                  Color: <span className="text-dark-primary">{selectedColor}</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-lg border text-xs font-medium transition-colors ${
                        selectedColor === color
                          ? 'border-electric-blue bg-dark-surface-container text-dark-on-surface'
                          : 'border-dark-outline-variant bg-dark-surface-container text-dark-on-surface-variant hover:border-electric-blue'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Variant: Capacity */}
            {product.capacities && product.capacities.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-dark-on-surface">Capacidad</span>
                <div className="flex flex-wrap gap-2">
                  {product.capacities.map((cap) => (
                    <button
                      key={cap.label}
                      type="button"
                      onClick={() => setSelectedCapacity(cap.label)}
                      className={`px-5 py-2.5 rounded-lg border text-sm font-semibold transition-colors ${
                        selectedCapacity === cap.label
                          ? 'border-electric-blue bg-electric-blue text-on-electric-blue'
                          : 'border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-electric-blue'
                      }`}
                    >
                      {cap.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="inline-flex items-center rounded-lg border border-dark-outline-variant bg-dark-surface-container">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                  className="w-11 h-11 inline-flex items-center justify-center text-dark-on-surface hover:text-electric-blue"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-semibold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Aumentar cantidad"
                  className="w-11 h-11 inline-flex items-center justify-center text-dark-on-surface hover:text-electric-blue"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={product.stockCount <= 0}
                onClick={handleAddMain}
                className="flex-1 min-w-48 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container disabled:opacity-50 transition-colors"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span>Agregar al carrito</span>
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hola RALO Digital, consulto por ${product.name} (${selectedCapacity || ''} ${selectedColor || ''})`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-neon-violet bg-dark-surface-container text-dark-secondary font-semibold text-sm hover:bg-dark-surface-container-high transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Consultar disponibilidad por WhatsApp</span>
            </a>

            {/* Store Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-4 border-t border-dark-outline-variant text-[13px] text-dark-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                <span>Despacho en el día</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Store className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                <span>Retiro Alejandro Roca</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                <span>Garantía 12 meses</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications & Box Contents */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
              Especificaciones técnicas
            </h2>
            <dl className="divide-y divide-dark-outline-variant border-t border-b border-dark-outline-variant text-[15px]">
              {(product.specs && product.specs.length > 0
                ? product.specs
                : [
                    { label: 'Categoría', value: product.category },
                    { label: 'SKU', value: product.sku },
                    { label: 'Condición', value: 'Nuevo sellado de fábrica' },
                    { label: 'Garantía', value: 'Garantía oficial escrita RALO Digital' },
                  ]
              ).map((spec) => (
                <div key={spec.label} className="py-3 grid grid-cols-2 gap-4">
                  <dt className="text-dark-on-surface-variant">{spec.label}</dt>
                  <dd className="text-dark-on-surface font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
              ¿Qué incluye la caja?
            </h2>
            <ul className="flex flex-col gap-2 text-[15px] text-dark-on-surface-variant">
              {(product.boxItems && product.boxItems.length > 0
                ? product.boxItems
                : [
                    `${product.name} original`,
                    'Accesorios incluidos de fábrica',
                    'Factura A o B y certificado de garantía RALO Digital',
                  ]
              ).map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant"
                >
                  {idx === 0 ? (
                    <Smartphone className="w-5 h-5 text-electric-blue shrink-0" aria-hidden="true" />
                  ) : idx === 1 ? (
                    <Cable className="w-5 h-5 text-electric-blue shrink-0" aria-hidden="true" />
                  ) : (
                    <FileText className="w-5 h-5 text-dark-secondary shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-dark-on-surface text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Accessories */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
            Completá tu equipo
          </h2>
          <button
            type="button"
            onClick={() => onSelectCategory('Todos')}
            className="text-sm font-semibold text-dark-primary hover:underline"
          >
            Ver todo el catálogo
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-stretch">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onSelectProduct={onSelectProduct}
              onAddToCart={(prod) => onAddToCart(prod, 1)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
