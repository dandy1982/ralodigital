import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Landmark,
  Lock,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_IMAGES } from '../data/seedData';
import { CartItem, OrderRecord, ViewId } from '../types/store';
import { formatARS } from '../utils/format';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface CheckoutViewProps {
  cartItems: CartItem[];
  onNavigate: (view: ViewId) => void;
  onCompleteOrder: (order: OrderRecord) => void;
}

type PaymentMethod = 'card' | 'transfer' | 'mp';

interface ShippingOption {
  id: 'moto' | 'andreani' | 'pickup';
  title: string;
  subtitle: string;
  cost: number;
  requiresAddress: boolean;
}

const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'moto',
    title: 'Moto Express en el día (CABA y GBA)',
    subtitle: 'Llega hoy comprando antes de las 15 hs',
    cost: 4500,
    requiresAddress: true,
  },
  {
    id: 'andreani',
    title: 'Andreani a todo el país',
    subtitle: 'Entrega en 2 a 4 días hábiles con seguimiento',
    cost: 6900,
    requiresAddress: true,
  },
  {
    id: 'pickup',
    title: 'Retiro en sucursal RALO Digital',
    subtitle: 'Blvd. Roca 2, Alejandro Roca, Córdoba · Listo en 2 horas',
    cost: 0,
    requiresAddress: false,
  },
];

export function CheckoutView({
  cartItems,
  onNavigate,
  onCompleteOrder,
}: CheckoutViewProps) {
  const [email, setEmail] = useState('martin.garcia@gmail.com');
  const [dni, setDni] = useState('38.492.110');
  const [phone, setPhone] = useState('+54 9 11 5482-9031');

  const [shippingId, setShippingId] = useState<ShippingOption['id']>('moto');
  const [street, setStreet] = useState('Av. Santa Fe 3420');
  const [apt, setApt] = useState('4° B');
  const [zip, setZip] = useState('1425');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('4507 9900 1234 5678');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('842');
  const [cardHolder, setCardHolder] = useState('MARTIN GARCIA');

  const [couponInput, setCouponInput] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponFeedback, setCouponFeedback] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingId) || SHIPPING_OPTIONS[0];
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  let discount = 0;
  if (paymentMethod === 'transfer') discount += subtotal * 0.1;
  if (couponApplied) discount += subtotal * 0.1;
  const finalTotal = Math.max(0, subtotal + selectedShipping.cost - discount);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === 'RALO10') {
      setCouponApplied(true);
      setCouponFeedback('Cupón RALO10 aplicado (10% OFF).');
    } else {
      setCouponApplied(false);
      setCouponFeedback('Probá con el código RALO10 para 10% OFF.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    const order: OrderRecord = {
      id: `RALO-${Math.floor(4821 + Math.random() * 900)}`,
      createdAt: new Date().toLocaleString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      email: email.trim(),
      dni: dni.trim(),
      phone: phone.trim(),
      shippingLabel: selectedShipping.title,
      shippingCost: selectedShipping.cost,
      paymentMethod,
      discount,
      subtotal,
      total: finalTotal,
      items: cartItems,
      status: 'Confirmado',
    };
    setConfirmedOrder(order);
    onCompleteOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-background">
      {/* Focused Checkout Header */}
      <header className="sticky top-0 z-40 bg-dark-background/95 backdrop-blur-sm border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-dark-on-surface-variant hover:text-dark-primary transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Volver a la tienda</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="shrink-0 flex items-center"
            aria-label="RALO Digital"
          >
            <ImageWithFallback
              src={BRAND_IMAGES.logo}
              alt="RALO Digital"
              fallbackLabel="RALO Digital"
              className="h-9 w-auto object-contain rounded-sm"
            />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-xs font-medium text-on-success-container whitespace-nowrap shrink-0">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Checkout Tiendanube</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-8">
        {/* Step Indicator */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-dark-outline-variant pb-6">
          <div>
            <h1 className="font-headline text-[32px] leading-[38px] tracking-[-0.4px] font-bold text-dark-on-surface">
              Finalizar compra
            </h1>
            <p className="text-[15px] leading-[22px] text-dark-on-surface-variant mt-1">
              Completá tus datos de entrega y elegí el medio de pago.
            </p>
          </div>

          <ol className="flex items-center gap-2 text-xs font-medium" aria-label="Pasos del checkout">
            <li className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-electric-blue text-on-electric-blue">
              <span className="font-mono tabular-nums">1</span>
              <span>Datos y envío</span>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-dark-outline" aria-hidden="true" />
            <li className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface">
              <span className="font-mono tabular-nums">2</span>
              <span>Pago</span>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-dark-outline" aria-hidden="true" />
            <li
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${
                confirmedOrder
                  ? 'bg-electric-blue text-on-electric-blue'
                  : 'bg-dark-surface-container border border-dark-outline-variant text-dark-outline'
              }`}
            >
              <span className="font-mono tabular-nums">3</span>
              <span>Confirmación</span>
            </li>
          </ol>
        </div>

        {/* Order Confirmation Banner */}
        {confirmedOrder && (
          <section className="mb-8 rounded-2xl bg-dark-surface-container-low border border-electric-blue p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-success-container text-on-success-container flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
                  ¡Pedido #{confirmedOrder.id} confirmado!
                </h2>
                <p className="text-[15px] text-dark-on-surface-variant">
                  Enviamos el comprobante y el seguimiento de Tiendanube a{' '}
                  <strong className="text-dark-on-surface">{confirmedOrder.email}</strong>. Total abonado:{' '}
                  <span className="font-mono font-semibold text-dark-on-surface tabular-nums">
                    {formatARS(confirmedOrder.total)}
                  </span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="px-5 py-2.5 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors shrink-0"
            >
              Seguir comprando
            </button>
          </section>
        )}

        {!confirmedOrder && cartItems.length === 0 ? (
          <div className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-12 text-center flex flex-col items-center gap-4">
            <p className="text-lg font-semibold text-dark-on-surface">
              Tu carrito está vacío
            </p>
            <p className="text-sm text-dark-on-surface-variant">
              Agregá productos desde el catálogo para continuar con el checkout.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="px-6 py-3 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors"
            >
              Explorar catálogo
            </button>
          </div>
        ) : (
          !confirmedOrder && (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                {/* 1. Datos de contacto */}
                <section className="rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                      1. Datos de contacto
                    </h2>
                    <span className="text-xs font-medium text-dark-secondary">Requerido</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2 flex flex-col gap-1.5">
                      <label htmlFor="customer-email" className="text-xs font-medium text-dark-on-surface-variant">
                        Correo electrónico (para recibir el comprobante)
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface focus:border-electric-blue focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="customer-dni" className="text-xs font-medium text-dark-on-surface-variant">
                        DNI o CUIT
                      </label>
                      <input
                        id="customer-dni"
                        type="text"
                        required
                        value={dni}
                        onChange={(e) => setDni(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface tabular-nums focus:border-electric-blue focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="customer-phone" className="text-xs font-medium text-dark-on-surface-variant">
                        Teléfono / WhatsApp
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface tabular-nums focus:border-electric-blue focus:outline-none"
                      />
                    </div>
                  </div>
                </section>

                {/* 2. Método de entrega */}
                <section className="rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
                  <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                    2. Método de entrega
                  </h2>

                  <div className="flex flex-col gap-2.5">
                    {SHIPPING_OPTIONS.map((opt) => {
                      const isSelected = shippingId === opt.id;
                      return (
                        <label
                          key={opt.id}
                          className={`flex items-center justify-between gap-4 p-4 rounded-lg bg-dark-surface-container border cursor-pointer transition-colors ${
                            isSelected
                              ? 'border-electric-blue'
                              : 'border-dark-outline-variant hover:border-electric-blue'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping"
                              checked={isSelected}
                              onChange={() => setShippingId(opt.id)}
                              className="border-dark-outline-variant bg-dark-surface-container-low text-electric-blue focus:ring-electric-blue"
                            />
                            <div className="flex flex-col">
                              <span className="font-semibold text-sm text-dark-on-surface">
                                {opt.title}
                              </span>
                              <span className="text-[13px] text-dark-on-surface-variant">
                                {opt.subtitle}
                              </span>
                            </div>
                          </div>
                          {opt.cost === 0 ? (
                            <span className="text-sm font-semibold text-on-success-container shrink-0">
                              Gratis
                            </span>
                          ) : (
                            <span className="font-headline text-base font-bold text-dark-on-surface tabular-nums shrink-0">
                              {formatARS(opt.cost)}
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>

                  {selectedShipping.requiresAddress && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-dark-outline-variant">
                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label htmlFor="shipping-street" className="text-xs font-medium text-dark-on-surface-variant">
                          Calle y altura
                        </label>
                        <input
                          id="shipping-street"
                          type="text"
                          required
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface focus:border-electric-blue focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="shipping-apt" className="text-xs font-medium text-dark-on-surface-variant">
                          Piso / Depto (opcional)
                        </label>
                        <input
                          id="shipping-apt"
                          type="text"
                          value={apt}
                          onChange={(e) => setApt(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface focus:border-electric-blue focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="shipping-zip" className="text-xs font-medium text-dark-on-surface-variant">
                          Código Postal
                        </label>
                        <input
                          id="shipping-zip"
                          type="text"
                          required
                          value={zip}
                          onChange={(e) => setZip(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface tabular-nums focus:border-electric-blue focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </section>

                {/* 3. Medio de pago */}
                <section className="rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
                  <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                    3. Medio de pago
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="tablist" aria-label="Seleccionar medio de pago">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={paymentMethod === 'card'}
                      onClick={() => setPaymentMethod('card')}
                      className={`flex flex-col items-start gap-1 p-4 rounded-lg bg-dark-surface-container border text-left transition-colors ${
                        paymentMethod === 'card'
                          ? 'border-electric-blue'
                          : 'border-dark-outline-variant hover:border-electric-blue'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-electric-blue" aria-hidden="true" />
                      <span className="font-semibold text-sm text-dark-on-surface">Tarjeta</span>
                      <span className="text-[13px] text-dark-on-surface-variant">
                        Hasta 6 cuotas s/i
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={paymentMethod === 'transfer'}
                      onClick={() => setPaymentMethod('transfer')}
                      className={`flex flex-col items-start gap-1 p-4 rounded-lg bg-dark-surface-container border text-left transition-colors ${
                        paymentMethod === 'transfer'
                          ? 'border-electric-blue'
                          : 'border-dark-outline-variant hover:border-electric-blue'
                      }`}
                    >
                      <Landmark className="w-5 h-5 text-dark-secondary" aria-hidden="true" />
                      <span className="font-semibold text-sm text-dark-on-surface">
                        Transferencia
                      </span>
                      <span className="text-[13px] text-on-success-container">10% OFF extra</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={paymentMethod === 'mp'}
                      onClick={() => setPaymentMethod('mp')}
                      className={`flex flex-col items-start gap-1 p-4 rounded-lg bg-dark-surface-container border text-left transition-colors ${
                        paymentMethod === 'mp'
                          ? 'border-electric-blue'
                          : 'border-dark-outline-variant hover:border-electric-blue'
                      }`}
                    >
                      <QrCode className="w-5 h-5 text-electric-blue" aria-hidden="true" />
                      <span className="font-semibold text-sm text-dark-on-surface">
                        Mercado Pago
                      </span>
                      <span className="text-[13px] text-dark-on-surface-variant">
                        QR o dinero en cuenta
                      </span>
                    </button>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-dark-outline-variant">
                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label htmlFor="card-number" className="text-xs font-medium text-dark-on-surface-variant">
                          Número de tarjeta
                        </label>
                        <input
                          id="card-number"
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface tabular-nums focus:border-electric-blue focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="card-expiry" className="text-xs font-medium text-dark-on-surface-variant">
                          Vencimiento (MM/AA)
                        </label>
                        <input
                          id="card-expiry"
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface tabular-nums focus:border-electric-blue focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="card-cvv" className="text-xs font-medium text-dark-on-surface-variant">
                          Código de seguridad
                        </label>
                        <input
                          id="card-cvv"
                          type="text"
                          required
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface tabular-nums focus:border-electric-blue focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label htmlFor="card-holder" className="text-xs font-medium text-dark-on-surface-variant">
                          Nombre y apellido del titular
                        </label>
                        <input
                          id="card-holder"
                          type="text"
                          required
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface focus:border-electric-blue focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'transfer' && (
                    <div className="p-4 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1">
                      <span className="font-semibold text-sm text-dark-on-surface">
                        10% de descuento aplicado por transferencia bancaria
                      </span>
                      <p className="text-[13px] text-dark-on-surface-variant">
                        Al confirmar el pedido te mostramos el Alias (<span className="font-mono text-dark-on-surface">RALO.DIGITAL.TECH</span>) y CBU para transferir y enviarnos el comprobante por WhatsApp.
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'mp' && (
                    <div className="p-4 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1">
                      <span className="font-semibold text-sm text-dark-on-surface">
                        Pago rápido con Mercado Pago / MODO
                      </span>
                      <p className="text-[13px] text-dark-on-surface-variant">
                        Al confirmar el pedido se genera tu enlace de pago seguro integrado con Tiendanube.
                      </p>
                    </div>
                  )}
                </section>
              </div>

              {/* Right Column: Sticky Order Summary */}
              <aside
                className="lg:col-span-5 rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-5 lg:sticky lg:top-24"
                aria-label="Resumen del pedido"
              >
                <div className="flex items-center justify-between border-b border-dark-outline-variant pb-3">
                  <h2 className="font-headline text-lg font-semibold text-dark-on-surface">
                    Resumen del pedido
                  </h2>
                  <span className="text-xs font-medium text-dark-on-surface-variant tabular-nums">
                    {totalCount === 1 ? '1 producto' : `${totalCount} productos`}
                  </span>
                </div>

                {/* Items */}
                <div className="flex flex-col gap-3">
                  {cartItems.map((item) => (
                    <div key={item.cartKey} className="flex items-center gap-3">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded object-cover shrink-0 border border-dark-outline-variant bg-dark-surface-container"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-dark-on-surface truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-dark-on-surface-variant tabular-nums">
                          Cantidad: {item.qty}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-dark-on-surface tabular-nums shrink-0">
                        {formatARS(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Coupon Input */}
                <div className="flex items-center gap-2 pt-3 border-t border-dark-outline-variant">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    aria-label="Código de cupón"
                    placeholder="Cupón de descuento (ej. RALO10)"
                    className="flex-1 px-3 py-2 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[13px] text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-sm font-semibold text-dark-on-surface hover:border-electric-blue transition-colors"
                  >
                    Aplicar
                  </button>
                </div>
                {couponFeedback && (
                  <p
                    className={`text-[13px] ${
                      couponApplied ? 'text-on-success-container' : 'text-dark-on-surface-variant'
                    }`}
                  >
                    {couponFeedback}
                  </p>
                )}

                {/* Totals Breakdown */}
                <div className="flex flex-col gap-2 pt-3 border-t border-dark-outline-variant text-sm">
                  <div className="flex items-center justify-between text-dark-on-surface-variant">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">{formatARS(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-dark-on-surface-variant">
                    <span>Envío</span>
                    <span className="font-mono tabular-nums">
                      {selectedShipping.cost === 0 ? 'Gratis' : formatARS(selectedShipping.cost)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-on-success-container">
                      <span>Descuento</span>
                      <span className="font-mono tabular-nums">-{formatARS(discount)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-3 border-t border-dark-outline-variant">
                    <span className="font-headline text-lg font-bold text-dark-on-surface">Total</span>
                    <span className="font-headline text-2xl font-extrabold text-dark-on-surface tabular-nums">
                      {formatARS(finalTotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors"
                >
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>Confirmar y pagar {formatARS(finalTotal)}</span>
                </button>

                {/* Trust Signals */}
                <div className="grid grid-cols-2 gap-2 pt-1 text-[13px] text-dark-on-surface-variant">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                    <span>Compra protegida</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                    <span>Garantía oficial</span>
                  </div>
                </div>
              </aside>
            </form>
          )
        )}
      </main>
    </div>
  );
}
