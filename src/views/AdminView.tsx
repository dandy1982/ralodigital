import { useRef, useState } from 'react';
import {
  AlertTriangle,
  CloudCheck,
  ExternalLink,
  Layers,
  LayoutDashboard,
  Minus,
  Package,
  Plus,
  Receipt,
  Search,
  Settings,
  Trash2,
  Upload,
  Wrench,
} from 'lucide-react';
import { BRAND_IMAGES, PRODUCT_IMAGE_PRESETS } from '../data/seedData';
import {
  OrderRecord,
  Product,
  ProductCategory,
  ServiceRequest,
  ViewId,
} from '../types/store';
import { formatARS } from '../utils/format';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface AdminViewProps {
  products: Product[];
  orders: OrderRecord[];
  serviceRequests: ServiceRequest[];
  onAddProduct: (product: Product) => void;
  onAdjustStock: (id: string, delta: number) => void;
  onTogglePublished: (id: string) => void;
  onDeleteProduct: (id: string) => void;
  onNavigate: (view: ViewId) => void;
}

type AdminSection = 'overview' | 'products' | 'orders' | 'service' | 'settings';

export function AdminView({
  products,
  orders,
  serviceRequests,
  onAddProduct,
  onAdjustStock,
  onTogglePublished,
  onDeleteProduct,
  onNavigate,
}: AdminViewProps) {
  const [section, setSection] = useState<AdminSection>('products');
  const [searchTerm, setSearchTerm] = useState('');

  // Form state
  const [selectedImage, setSelectedImage] = useState(PRODUCT_IMAGE_PRESETS[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Celulares');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [publishNow, setPublishNow] = useState(true);
  const [feedback, setFeedback] = useState('');

  const [storeAlias, setStoreAlias] = useState('RALO.DIGITAL.TECH');
  const [whatsappContact, setWhatsappContact] = useState('+5493585729556');
  const [settingsSaved, setSettingsSaved] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const publishedCount = products.filter((p) => p.published).length;
  const totalStock = products.reduce((sum, p) => sum + p.stockCount, 0);
  const lowStockCount = products.filter((p) => p.stockCount < 5).length;

  const filteredProducts = products.filter((item) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const handleSubmitProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = parseInt(price, 10) || 0;
    const numericStock = Math.max(0, parseInt(stock, 10) || 0);
    if (!name.trim() || !sku.trim() || numericPrice <= 0) return;

    const imageToUse = customImageUrl.trim() || selectedImage;
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      sku: sku.trim().toUpperCase(),
      name: name.trim(),
      subtitle: description.trim() || 'Equipo sellado · Garantía oficial RALO Digital',
      description:
        description.trim() ||
        'Producto cargado desde Panel Admin, sincronizado con tienda online y Tiendanube.',
      category,
      price: numericPrice,
      stockCount: numericStock,
      stockLabel: numericStock === 0 ? 'Sin stock' : numericStock < 5 ? 'Últimas unidades' : 'En stock',
      published: publishNow,
      image: imageToUse,
    };

    onAddProduct(newProduct);
    setName('');
    setSku('');
    setPrice('');
    setStock('');
    setDescription('');
    setCustomImageUrl('');
    setPublishNow(true);
    setFeedback('Producto cargado y sincronizado con el catálogo en vivo.');
  };

  const focusForm = () => {
    setSection('products');
    setTimeout(() => nameInputRef.current?.focus(), 50);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-dark-background">
      {/* Left Admin Sidebar */}
      <aside className="lg:w-64 shrink-0 bg-dark-surface-container-low border-b lg:border-b-0 lg:border-r border-dark-outline-variant flex flex-col justify-between lg:min-h-screen">
        <div className="p-4 flex flex-col gap-6">
          {/* Brand & Admin Tag */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-dark-outline-variant">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2"
              aria-label="RALO Digital"
            >
              <ImageWithFallback
                src={BRAND_IMAGES.logo}
                alt="RALO Digital"
                fallbackLabel="RALO Digital"
                className="h-8 w-auto object-contain rounded-sm"
              />
            </button>
            <span className="px-2 py-0.5 rounded bg-dark-surface-container border border-neon-violet text-xs font-semibold text-dark-secondary">
              ADMIN
            </span>
          </div>

          {/* Admin Navigation Menu */}
          <nav className="flex lg:flex-col gap-1 overflow-x-auto" aria-label="Menú de administración">
            <button
              type="button"
              onClick={() => setSection('overview')}
              className={`shrink-0 flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                section === 'overview'
                  ? 'bg-electric-blue text-on-electric-blue font-semibold'
                  : 'text-dark-on-surface-variant hover:bg-dark-surface-container hover:text-dark-on-surface'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Resumen</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('products')}
              className={`shrink-0 flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                section === 'products'
                  ? 'bg-electric-blue text-on-electric-blue font-semibold'
                  : 'text-dark-on-surface-variant hover:bg-dark-surface-container hover:text-dark-on-surface'
              }`}
            >
              <Package className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Productos y Stock</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('orders')}
              className={`shrink-0 flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                section === 'orders'
                  ? 'bg-electric-blue text-on-electric-blue font-semibold'
                  : 'text-dark-on-surface-variant hover:bg-dark-surface-container hover:text-dark-on-surface'
              }`}
            >
              <Receipt className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Pedidos Tiendanube ({orders.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('service')}
              className={`shrink-0 flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                section === 'service'
                  ? 'bg-electric-blue text-on-electric-blue font-semibold'
                  : 'text-dark-on-surface-variant hover:bg-dark-surface-container hover:text-dark-on-surface'
              }`}
            >
              <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Servicio Técnico ({serviceRequests.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('settings')}
              className={`shrink-0 flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                section === 'settings'
                  ? 'bg-electric-blue text-on-electric-blue font-semibold'
                  : 'text-dark-on-surface-variant hover:bg-dark-surface-container hover:text-dark-on-surface'
              }`}
            >
              <Settings className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Configuración</span>
            </button>
          </nav>
        </div>

        {/* Bottom Sidebar: Store Link & Admin Profile */}
        <div className="hidden lg:flex flex-col gap-4 p-4 border-t border-dark-outline-variant">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-sm font-semibold text-dark-on-surface hover:border-electric-blue transition-colors"
          >
            <span>Ver tienda online</span>
            <ExternalLink className="w-4 h-4 text-dark-primary" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2.5 px-1">
            <div className="w-9 h-9 rounded-full bg-dark-surface-container-high border border-neon-violet flex items-center justify-center text-xs font-semibold text-dark-secondary">
              RL
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-dark-on-surface">RALO Admin</span>
              <span className="text-xs text-dark-on-surface-variant">Alejandro Roca, Cba</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Bar */}
        <header className="sticky top-0 z-30 bg-dark-background/95 backdrop-blur-sm border-b border-dark-outline-variant px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col">
            <h1 className="font-headline text-2xl font-bold text-dark-on-surface">
              Carga y Gestión de Productos
            </h1>
            <p className="text-[13px] text-dark-on-surface-variant">
              Publicá equipos, accesorios y repuestos sincronizados con Tiendanube.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-success-container text-on-success-container text-xs font-medium">
              <CloudCheck className="w-4 h-4" aria-hidden="true" />
              <span>Sincronizado Tiendanube</span>
            </span>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="lg:hidden px-3 py-2 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-xs font-semibold text-dark-on-surface"
            >
              Ver tienda
            </button>
            <button
              type="button"
              onClick={focusForm}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Nuevo producto</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 flex flex-col gap-8">
          {/* KPI Summary Strip */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Resumen de inventario">
            <div className="rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-4 flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-[13px] text-dark-on-surface-variant">
                  Productos publicados
                </span>
                <span className="font-headline text-[32px] leading-[38px] font-bold text-dark-on-surface tabular-nums">
                  {publishedCount}
                </span>
              </div>
              <div className="w-11 h-11 rounded-full bg-dark-surface-container border border-electric-blue flex items-center justify-center text-dark-primary">
                <Package className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <div className="rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-4 flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-[13px] text-dark-on-surface-variant">Unidades en stock</span>
                <span className="font-headline text-[32px] leading-[38px] font-bold text-dark-on-surface tabular-nums">
                  {totalStock}
                </span>
              </div>
              <div className="w-11 h-11 rounded-full bg-dark-surface-container border border-neon-violet flex items-center justify-center text-dark-secondary">
                <Layers className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <div className="rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-4 flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-[13px] text-dark-on-surface-variant">
                  Stock bajo (&lt; 5 u.)
                </span>
                <span className="font-headline text-[32px] leading-[38px] font-bold text-on-success-container tabular-nums">
                  {lowStockCount}
                </span>
              </div>
              <div className="w-11 h-11 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-dark-primary">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>
          </section>

          {section === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
                <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                  Últimos pedidos Tiendanube
                </h2>
                {orders.slice(0, 4).map((ord) => (
                  <div
                    key={ord.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant"
                  >
                    <div>
                      <p className="font-semibold text-sm text-dark-on-surface">
                        #{ord.id} · {ord.email}
                      </p>
                      <p className="text-xs text-dark-on-surface-variant">{ord.shippingLabel}</p>
                    </div>
                    <span className="font-mono font-semibold text-sm text-dark-primary tabular-nums">
                      {formatARS(ord.total)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
                <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                  Alertas de reposición
                </h2>
                {products.filter((p) => p.stockCount < 5).length === 0 ? (
                  <p className="text-sm text-dark-on-surface-variant">
                    Todos los productos cuentan con stock saludable.
                  </p>
                ) : (
                  products
                    .filter((p) => p.stockCount < 5)
                    .map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant"
                      >
                        <div>
                          <p className="font-semibold text-sm text-dark-on-surface">{p.name}</p>
                          <p className="font-mono text-xs text-dark-outline">{p.sku}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onAdjustStock(p.id, 5)}
                          className="px-3 py-1.5 rounded-lg bg-electric-blue text-on-electric-blue text-xs font-semibold"
                        >
                          +5 unidades
                        </button>
                      </div>
                    ))
                )}
              </div>
            </div>
          )}

          {section === 'products' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              {/* Left: Cargar Nuevo Producto Form */}
              <section
                className="xl:col-span-5 rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-6"
                aria-label="Formulario de carga de producto"
              >
                <div className="flex items-center justify-between border-b border-dark-outline-variant pb-3">
                  <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                    Cargar nuevo producto
                  </h2>
                  <span className="text-xs font-medium text-dark-secondary">
                    Catálogo + Tiendanube
                  </span>
                </div>

                <form onSubmit={handleSubmitProduct} className="flex flex-col gap-4">
                  {/* Image Upload Box + Preview */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="prod-img-select"
                      className="text-xs font-medium text-dark-on-surface-variant"
                    >
                      Foto del producto
                    </label>
                    <div className="rounded-xl border border-dashed border-electric-blue bg-dark-surface-container p-4 flex items-center gap-4">
                      <ImageWithFallback
                        src={customImageUrl.trim() || selectedImage}
                        alt="Vista previa del producto"
                        className="w-16 h-16 rounded object-cover shrink-0 border border-dark-outline-variant"
                      />
                      <div className="flex-1 min-w-0 flex flex-col gap-2">
                        <span className="text-xs font-medium text-dark-on-surface">
                          Elegí imagen de estudio o pegá URL
                        </span>
                        <select
                          id="prod-img-select"
                          value={selectedImage}
                          onChange={(e) => setSelectedImage(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant text-[13px] text-dark-on-surface focus:border-electric-blue focus:outline-none"
                        >
                          {PRODUCT_IMAGE_PRESETS.map((preset) => (
                            <option key={preset.label} value={preset.url}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                        <input
                          type="url"
                          value={customImageUrl}
                          onChange={(e) => setCustomImageUrl(e.target.value)}
                          placeholder="Opcional: URL de imagen https://..."
                          className="w-full px-3 py-1.5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant text-xs text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Product Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="prod-name" className="text-xs font-medium text-dark-on-surface-variant">
                      Nombre del producto
                    </label>
                    <input
                      ref={nameInputRef}
                      id="prod-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. iPhone 16 Pro 256GB Titanio"
                      className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none"
                    />
                  </div>

                  {/* Category & SKU */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="prod-category" className="text-xs font-medium text-dark-on-surface-variant">
                        Categoría
                      </label>
                      <select
                        id="prod-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as ProductCategory)}
                        className="w-full px-3 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface focus:border-electric-blue focus:outline-none"
                      >
                        <option value="Celulares">Celulares</option>
                        <option value="Fundas y Cargadores">Fundas y Cargadores</option>
                        <option value="Auriculares">Auriculares</option>
                        <option value="Notebooks y Hubs">Notebooks y Hubs</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="prod-sku" className="text-xs font-medium text-dark-on-surface-variant">
                        SKU / Código
                      </label>
                      <input
                        id="prod-sku"
                        type="text"
                        required
                        value={sku}
                        onChange={(e) => setSku(e.target.value)}
                        placeholder="RALO-IP16-256"
                        className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Price ARS & Stock */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="prod-price" className="text-xs font-medium text-dark-on-surface-variant">
                        Precio (ARS)
                      </label>
                      <input
                        id="prod-price"
                        type="number"
                        min="100"
                        required
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="1599900"
                        className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface placeholder:text-dark-outline tabular-nums focus:border-electric-blue focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="prod-stock" className="text-xs font-medium text-dark-on-surface-variant">
                        Stock inicial (u.)
                      </label>
                      <input
                        id="prod-stock"
                        type="number"
                        min="0"
                        required
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        placeholder="10"
                        className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface placeholder:text-dark-outline tabular-nums focus:border-electric-blue focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="prod-desc" className="text-xs font-medium text-dark-on-surface-variant">
                      Descripción / Garantía
                    </label>
                    <textarea
                      id="prod-desc"
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Equipo sellado, liberado, garantía oficial 12 meses..."
                      className="w-full px-4 py-2 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[13px] text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none"
                    />
                  </div>

                  {/* Publish Toggle */}
                  <label className="inline-flex items-center gap-2 cursor-pointer text-[13px] text-dark-on-surface-variant">
                    <input
                      type="checkbox"
                      checked={publishNow}
                      onChange={(e) => setPublishNow(e.target.checked)}
                      className="rounded border-dark-outline-variant bg-dark-surface-container text-electric-blue focus:ring-electric-blue"
                    />
                    <span>Publicar inmediatamente en tienda y Tiendanube</span>
                  </label>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors"
                  >
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    <span>Publicar producto</span>
                  </button>

                  {feedback && (
                    <p className="text-[13px] text-on-success-container text-center">{feedback}</p>
                  )}
                </form>
              </section>

              {/* Right: Inventory Table */}
              <section
                className="xl:col-span-7 rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden flex flex-col"
                aria-label="Productos cargados"
              >
                <div className="p-6 border-b border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                    Productos en catálogo
                  </h2>
                  <div className="relative w-full sm:w-64">
                    <input
                      type="search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      aria-label="Filtrar inventario"
                      placeholder="Filtrar por nombre o SKU..."
                      className="w-full pl-3 pr-9 py-2 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[13px] text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none"
                    />
                    <Search
                      className="w-4 h-4 text-dark-outline absolute right-3 top-2.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-dark-outline-variant bg-dark-surface-container text-xs font-semibold text-dark-on-surface-variant">
                        <th className="py-3 px-4">Producto</th>
                        <th className="py-3 px-4">Categoría</th>
                        <th className="py-3 px-4">Precio</th>
                        <th className="py-3 px-4">Stock</th>
                        <th className="py-3 px-4">Estado</th>
                        <th className="py-3 px-4 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-outline-variant text-[13px]">
                      {filteredProducts.map((item) => {
                        const isLow = item.stockCount < 5;
                        return (
                          <tr key={item.id} className="hover:bg-dark-surface-container transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2.5">
                                <ImageWithFallback
                                  src={item.image}
                                  alt={item.name}
                                  className="w-10 h-10 rounded object-cover shrink-0 border border-dark-outline-variant bg-dark-surface-container"
                                />
                                <div className="flex flex-col min-w-0">
                                  <span className="font-medium text-sm text-dark-on-surface truncate max-w-48">
                                    {item.name}
                                  </span>
                                  <span className="font-mono text-xs text-dark-outline tabular-nums">
                                    {item.sku}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-dark-on-surface-variant whitespace-nowrap">
                              {item.category}
                            </td>
                            <td className="py-3 px-4 font-mono font-semibold text-dark-on-surface tabular-nums whitespace-nowrap">
                              {formatARS(item.price)}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span
                                className={`px-2 py-0.5 rounded text-xs font-mono font-medium tabular-nums ${
                                  isLow
                                    ? 'bg-dark-error-container text-dark-on-error-container'
                                    : 'bg-success-container text-on-success-container'
                                }`}
                              >
                                {item.stockCount} u.
                              </span>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => onTogglePublished(item.id)}
                                className={`text-xs font-semibold hover:underline ${
                                  item.published ? 'text-dark-primary' : 'text-dark-outline'
                                }`}
                              >
                                {item.published ? 'Publicado' : 'Borrador'}
                              </button>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => onAdjustStock(item.id, -1)}
                                  aria-label={`Restar stock a ${item.name}`}
                                  className="w-7 h-7 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-electric-blue inline-flex items-center justify-center"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onAdjustStock(item.id, 1)}
                                  aria-label={`Sumar stock a ${item.name}`}
                                  className="w-7 h-7 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-electric-blue inline-flex items-center justify-center"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteProduct(item.id)}
                                  aria-label={`Eliminar ${item.name}`}
                                  className="w-7 h-7 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface-variant hover:border-dark-error hover:text-dark-error inline-flex items-center justify-center"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {section === 'orders' && (
            <section className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden">
              <div className="p-6 border-b border-dark-outline-variant flex items-center justify-between">
                <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                  Pedidos registrados en Tiendanube
                </h2>
                <span className="text-xs font-mono text-dark-on-surface-variant tabular-nums">
                  {orders.length} pedidos
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-dark-outline-variant bg-dark-surface-container text-xs font-semibold text-dark-on-surface-variant">
                      <th className="py-3 px-4">Pedido</th>
                      <th className="py-3 px-4">Cliente</th>
                      <th className="py-3 px-4">Entrega</th>
                      <th className="py-3 px-4">Total</th>
                      <th className="py-3 px-4">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-outline-variant text-[13px]">
                    {orders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-dark-surface-container transition-colors">
                        <td className="py-3 px-4 font-mono font-semibold text-dark-on-surface">
                          #{ord.id}
                          <span className="block text-xs text-dark-outline font-normal">
                            {ord.createdAt}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-dark-on-surface">
                          {ord.email}
                          <span className="block text-xs text-dark-on-surface-variant">
                            {ord.phone}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-dark-on-surface-variant">
                          {ord.shippingLabel}
                        </td>
                        <td className="py-3 px-4 font-mono font-semibold text-dark-on-surface tabular-nums">
                          {formatARS(ord.total)}
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2.5 py-1 rounded bg-success-container text-on-success-container text-xs font-medium">
                            {ord.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {section === 'service' && (
            <section className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                  Consultas de Servicio Técnico
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('service')}
                  className="text-xs font-semibold text-dark-primary hover:underline"
                >
                  Ir a vista Servicio Técnico →
                </button>
              </div>
              {serviceRequests.length === 0 ? (
                <p className="text-sm text-dark-on-surface-variant">
                  Aún no hay consultas enviadas desde el formulario de diagnóstico.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {serviceRequests.map((req) => (
                    <div
                      key={req.id}
                      className="p-4 rounded-xl bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-dark-secondary">
                          {req.deviceType}
                        </span>
                        <span className="text-xs font-mono text-dark-outline">
                          {req.createdAt}
                        </span>
                      </div>
                      <h3 className="font-semibold text-sm text-dark-on-surface">{req.model}</h3>
                      <p className="text-[13px] text-dark-on-surface-variant">{req.issue}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {section === 'settings' && (
            <section className="max-w-xl rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
              <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                Configuración de Tienda
              </h2>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cfg-alias" className="text-xs font-medium text-dark-on-surface-variant">
                  Alias bancario para transferencias (10% OFF)
                </label>
                <input
                  id="cfg-alias"
                  type="text"
                  value={storeAlias}
                  onChange={(e) => setStoreAlias(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-sm text-dark-on-surface font-mono focus:border-electric-blue focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cfg-wa" className="text-xs font-medium text-dark-on-surface-variant">
                  WhatsApp oficial de atención
                </label>
                <input
                  id="cfg-wa"
                  type="text"
                  value={whatsappContact}
                  onChange={(e) => setWhatsappContact(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-sm text-dark-on-surface font-mono focus:border-electric-blue focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSettingsSaved(true)}
                className="self-start px-5 py-2.5 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors"
              >
                Guardar configuración
              </button>
              {settingsSaved && (
                <p className="text-xs text-on-success-container">
                  Preferencias guardadas correctamente.
                </p>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
