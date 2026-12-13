import { useEffect, useState } from 'react';
import { INITIAL_ORDERS, INITIAL_PRODUCTS } from './data/seedData';
import {
  CartItem,
  OrderRecord,
  Product,
  ProductCategory,
  ServiceRequest,
  ViewId,
} from './types/store';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomeView } from './views/HomeView';
import { CatalogView } from './views/CatalogView';
import { ProductDetailView } from './views/ProductDetailView';
import { ServiceView } from './views/ServiceView';
import { CheckoutView } from './views/CheckoutView';
import { AdminView } from './views/AdminView';

const STORAGE_KEYS = {
  products: 'ralo_digital_products_v1',
  cart: 'ralo_digital_cart_v1',
  orders: 'ralo_digital_orders_v1',
  service: 'ralo_digital_service_v1',
};

const DEFAULT_CART: CartItem[] = [
  {
    cartKey: 'cargador-gan-65w',
    productId: 'cargador-gan-65w',
    name: 'Cargador GaN 65W + Cable USB-C',
    price: 48500,
    image: INITIAL_PRODUCTS[4].image,
    qty: 1,
  },
  {
    cartKey: 'funda-magsafe-kevlar',
    productId: 'funda-magsafe-kevlar',
    name: 'Funda MagSafe Kevlar Armor',
    price: 34900,
    image: INITIAL_PRODUCTS[3].image,
    qty: 1,
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.cart, DEFAULT_CART)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage<OrderRecord[]>(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(() =>
    loadFromStorage<ServiceRequest[]>(STORAGE_KEYS.service, [])
  );

  const [currentView, setCurrentView] = useState<ViewId>('home');
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'Todos'>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string>(INITIAL_PRODUCTS[0].id);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.service, JSON.stringify(serviceRequests));
    } catch {
      // Ignore storage quota errors
    }
  }, [serviceRequests]);

  const navigateTo = (view: ViewId) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: ProductCategory | 'Todos') => {
    setActiveCategory(cat);
    navigateTo('catalog');
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (currentView === 'catalog') return;
    if (q.trim().length > 0 && currentView !== 'admin' && currentView !== 'checkout') {
      setActiveCategory('Todos');
      setCurrentView('catalog');
    }
  };

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    setActiveCategory('Todos');
    navigateTo('catalog');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('Todos');
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    navigateTo('product');
  };

  const handleAddToCart = (
    product: Product,
    qty = 1,
    variantLabel?: string,
    overridePrice?: number
  ) => {
    const unitPrice = overridePrice ?? product.price;
    const cartKey = variantLabel ? `${product.id}__${variantLabel}` : product.id;
    const displayName = variantLabel ? `${product.name} (${variantLabel})` : product.name;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          name: displayName,
          price: unitPrice,
          image: product.image,
          qty,
          variantLabel,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleAdjustStock = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextStock = Math.max(0, p.stockCount + delta);
        return {
          ...p,
          stockCount: nextStock,
          stockLabel:
            nextStock === 0
              ? 'Sin stock'
              : nextStock < 5
              ? 'Últimas unidades'
              : 'En stock',
        };
      })
    );
  };

  const handleTogglePublished = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, published: !p.published } : p))
    );
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSubmitServiceRequest = (req: Omit<ServiceRequest, 'id' | 'createdAt'>) => {
    const record: ServiceRequest = {
      id: `SRV-${Date.now()}`,
      createdAt: new Date().toLocaleString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      ...req,
    };
    setServiceRequests((prev) => [record, ...prev]);
  };

  const selectedProduct =
    products.find((p) => p.id === selectedProductId) || products[0] || INITIAL_PRODUCTS[0];
  const cartItemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  if (currentView === 'checkout') {
    return (
      <CheckoutView
        cartItems={cart}
        onNavigate={navigateTo}
        onCompleteOrder={handleCompleteOrder}
      />
    );
  }

  if (currentView === 'admin') {
    return (
      <AdminView
        products={products}
        orders={orders}
        serviceRequests={serviceRequests}
        onAddProduct={handleAddProduct}
        onAdjustStock={handleAdjustStock}
        onTogglePublished={handleTogglePublished}
        onDeleteProduct={handleDeleteProduct}
        onNavigate={navigateTo}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-dark-background text-dark-on-surface">
      <Header
        currentView={currentView}
        searchQuery={searchQuery}
        cartItemCount={cartItemCount}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={navigateTo}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            products={products}
            onNavigate={navigateTo}
            onSelectCategory={handleSelectCategory}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(p) => handleAddToCart(p, 1)}
          />
        )}

        {currentView === 'catalog' && (
          <CatalogView
            products={products}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onSelectCategory={handleSelectCategory}
            onResetFilters={handleResetFilters}
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(p) => handleAddToCart(p, 1)}
          />
        )}

        {currentView === 'product' && (
          <ProductDetailView
            product={selectedProduct}
            allProducts={products}
            onNavigate={navigateTo}
            onSelectCategory={handleSelectCategory}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'service' && (
          <ServiceView onSubmitServiceRequest={handleSubmitServiceRequest} />
        )}
      </main>

      <Footer onNavigate={navigateTo} onSelectCategory={handleSelectCategory} />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />
    </div>
  );
}
