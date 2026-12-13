import { useMemo, useState } from 'react';
import { ChevronRight, MessageCircle, SearchX } from 'lucide-react';
import { Product, ProductCategory, ViewId } from '../types/store';
import { buildWhatsAppUrl } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

interface CatalogViewProps {
  products: Product[];
  activeCategory: ProductCategory | 'Todos';
  searchQuery: string;
  onSelectCategory: (cat: ProductCategory | 'Todos') => void;
  onResetFilters: () => void;
  onNavigate: (view: ViewId) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

type SortMode = 'featured' | 'price-asc' | 'price-desc';
type PriceRange = 'all' | 'under-60' | '60-to-200' | 'over-200';

const CATEGORY_LIST: Array<ProductCategory | 'Todos'> = [
  'Todos',
  'Celulares',
  'Fundas y Cargadores',
  'Auriculares',
  'Notebooks y Hubs',
];

export function CatalogView({
  products,
  activeCategory,
  searchQuery,
  onSelectCategory,
  onResetFilters,
  onNavigate,
  onSelectProduct,
  onAddToCart,
}: CatalogViewProps) {
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  const publishedProducts = useMemo(
    () => products.filter((p) => p.published),
    [products]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: publishedProducts.length };
    for (const p of publishedProducts) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [publishedProducts]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = publishedProducts.filter((p) => {
      if (activeCategory !== 'Todos' && p.category !== activeCategory) return false;
      if (onlyInStock && p.stockCount <= 0) return false;
      if (priceRange === 'under-60' && p.price > 60000) return false;
      if (priceRange === '60-to-200' && (p.price < 60000 || p.price > 200000)) return false;
      if (priceRange === 'over-200' && p.price <= 200000) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.subtitle.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortMode === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [publishedProducts, activeCategory, onlyInStock, priceRange, searchQuery, sortMode]);

  const handleClearAll = () => {
    setOnlyInStock(false);
    setPriceRange('all');
    setSortMode('featured');
    onResetFilters();
  };

  return (
    <div>
      {/* Catalog Page Header */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-8 pb-6 border-b border-dark-outline-variant">
        <div className="flex flex-col gap-4">
          <nav aria-label="Ruta de navegación" className="flex items-center gap-1.5 text-[13px] text-dark-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-dark-primary transition-colors"
            >
              Inicio
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-dark-outline" aria-hidden="true" />
            <span className="text-dark-on-surface font-medium">Catálogo de Productos</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-[32px] leading-[38px] tracking-[-0.4px] font-bold text-dark-on-surface">
                Catálogo de Productos
              </h1>
              <p className="text-[15px] leading-[22px] text-dark-on-surface-variant">
                Equipos sellados, accesorios originales y soluciones de conectividad con entrega inmediata.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="font-medium text-xs text-dark-on-surface-variant tabular-nums">
                {filtered.length === 1
                  ? '1 producto disponible'
                  : `${filtered.length} productos disponibles`}
              </span>
              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="text-xs font-medium text-dark-on-surface-variant">
                  Ordenar:
                </label>
                <select
                  id="sort-select"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[13px] text-dark-on-surface py-2 pl-3 pr-8 focus:border-electric-blue focus:outline-none"
                >
                  <option value="featured">Más destacados</option>
                  <option value="price-asc">Menor precio</option>
                  <option value="price-desc">Mayor precio</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Body: Sidebar Filters + Product Grid */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Filter Sidebar */}
          <aside
            className="lg:col-span-3 rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-6"
            aria-label="Filtros del catálogo"
          >
            <div className="flex items-center justify-between border-b border-dark-outline-variant pb-3">
              <h2 className="font-headline text-lg font-semibold text-dark-on-surface">Filtros</h2>
              <button
                type="button"
                onClick={handleClearAll}
                className="text-xs font-medium text-dark-primary hover:underline"
              >
                Limpiar todo
              </button>
            </div>

            {/* Category Filter */}
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-dark-on-surface">Categoría</h3>
              <div className="flex flex-col gap-1">
                {CATEGORY_LIST.map((cat) => {
                  const isCurrent = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                        isCurrent
                          ? 'bg-electric-blue text-on-electric-blue'
                          : 'text-dark-on-surface-variant hover:bg-dark-surface-container'
                      }`}
                    >
                      <span>{cat === 'Todos' ? 'Todas las categorías' : cat}</span>
                      <span className="tabular-nums font-mono text-xs">
                        {categoryCounts[cat] || 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stock Filter */}
            <div className="flex flex-col gap-2 border-t border-dark-outline-variant pt-4">
              <h3 className="text-sm font-semibold text-dark-on-surface">Disponibilidad</h3>
              <label className="inline-flex items-center gap-2 cursor-pointer text-[13px] text-dark-on-surface-variant">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded border-dark-outline-variant bg-dark-surface-container text-electric-blue focus:ring-electric-blue"
                />
                <span>Solo stock inmediato</span>
              </label>
            </div>

            {/* Price Range Filter */}
            <div className="flex flex-col gap-2 border-t border-dark-outline-variant pt-4">
              <h3 className="text-sm font-semibold text-dark-on-surface">Rango de precio</h3>
              <div className="flex flex-col gap-1.5 text-[13px] text-dark-on-surface-variant">
                {(
                  [
                    { value: 'all', label: 'Todos los precios' },
                    { value: 'under-60', label: 'Hasta $60.000' },
                    { value: '60-to-200', label: '$60.000 a $200.000' },
                    { value: 'over-200', label: 'Más de $200.000' },
                  ] as const
                ).map((opt) => (
                  <label key={opt.value} className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="priceRange"
                      value={opt.value}
                      checked={priceRange === opt.value}
                      onChange={() => setPriceRange(opt.value)}
                      className="border-dark-outline-variant bg-dark-surface-container text-electric-blue focus:ring-electric-blue"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Tech Service Quick Callout */}
            <div className="rounded-lg bg-dark-surface-container border border-neon-violet p-4 flex flex-col gap-2.5">
              <span className="text-xs font-semibold text-dark-secondary">Servicio Técnico</span>
              <p className="text-[13px] text-dark-on-surface-variant">
                ¿Necesitás cambiar pantalla o batería? Consultá presupuesto sin cargo.
              </p>
              <a
                href={buildWhatsAppUrl('Hola RALO Digital, consulto por servicio técnico')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-neon-violet text-on-neon-violet font-medium text-xs hover:bg-dark-secondary-container transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp Técnico</span>
              </a>
            </div>
          </aside>

          {/* Right Product Grid */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-12 text-center flex flex-col items-center gap-4">
                <SearchX className="w-10 h-10 text-dark-outline" aria-hidden="true" />
                <p className="text-lg font-semibold text-dark-on-surface">
                  No encontramos productos con esos filtros
                </p>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-5 py-2.5 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    showCategory
                    onSelectProduct={onSelectProduct}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
