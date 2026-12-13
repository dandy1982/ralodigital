export type ProductCategory =
  | 'Celulares'
  | 'Fundas y Cargadores'
  | 'Auriculares'
  | 'Notebooks y Hubs';

export type ViewId = 'home' | 'catalog' | 'product' | 'service' | 'checkout' | 'admin';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVariantOption {
  label: string;
  priceDelta?: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  description: string;
  category: ProductCategory;
  price: number;
  stockCount: number;
  stockLabel: string;
  published: boolean;
  image: string;
  gallery?: string[];
  colors?: string[];
  capacities?: ProductVariantOption[];
  specs?: ProductSpec[];
  boxItems?: string[];
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  qty: number;
  variantLabel?: string;
}

export interface TikTokVideo {
  id: string;
  title: string;
  desc: string;
  views: string;
  duration: string;
  image: string;
  deviceType: 'Celular' | 'Notebook' | 'Tablet';
  suggestedModel: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  email: string;
  dni: string;
  phone: string;
  shippingLabel: string;
  shippingCost: number;
  paymentMethod: 'card' | 'transfer' | 'mp';
  discount: number;
  subtotal: number;
  total: number;
  items: CartItem[];
  status: 'Confirmado' | 'En preparación' | 'Despachado';
}

export interface ServiceRequest {
  id: string;
  createdAt: string;
  deviceType: string;
  model: string;
  issue: string;
}
