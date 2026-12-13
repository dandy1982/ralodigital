import { useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  BatteryFull,
  Cpu,
  Headphones,
  MessageCircle,
  Microscope,
  Smartphone,
  Wrench,
  Zap,
} from 'lucide-react';
import { BRAND_IMAGES } from '../data/seedData';
import { Product, ProductCategory, ViewId } from '../types/store';
import { buildWhatsAppUrl } from '../utils/format';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';

interface HomeViewProps {
  products: Product[];
  onNavigate: (view: ViewId) => void;
  onSelectCategory: (cat: ProductCategory | 'Todos') => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function HomeView({
  products,
  onNavigate,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
}: HomeViewProps) {
  const [homeTab, setHomeTab] = useState<ProductCategory | 'Todos'>('Todos');

  const publishedProducts = products.filter((p) => p.published);
  const featuredProducts =
    homeTab === 'Todos'
      ? publishedProducts.slice(0, 6)
      : publishedProducts.filter((p) => p.category === homeTab).slice(0, 6);

  return (
    <div>
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-8 pb-16">
        <div className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col items-start justify-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-dark-secondary">
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Todo en un solo lugar</span>
            </span>
            <h1 className="font-headline text-[32px] leading-[38px] lg:text-[48px] lg:leading-[54px] tracking-[-0.75px] font-extrabold text-dark-on-surface text-balance">
              Tecnología y accesorios para tu día a día
            </h1>
            <p className="text-[15px] leading-[22px] text-dark-on-surface-variant max-w-prose">
              Equipos sellados, accesorios de carga rápida y repuestos certificados con envíos rápidos a todo el país y garantía oficial escrita en cada compra.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectCategory('Todos')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors"
              >
                <span>Ver catálogo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('service')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-semibold text-sm hover:border-neon-violet transition-colors"
              >
                <span>Servicio Técnico</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-dark-surface-container min-h-[288px]">
            <ImageWithFallback
              src={BRAND_IMAGES.heroTech}
              alt="Smartphone flagship, auriculares inalámbricos y cable USB-C de RALO Digital"
              fallbackLabel="RALO Digital — Tecnología"
              className="w-full h-72 sm:h-96 lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Categorías Destacadas */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="mb-6">
          <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.4px] font-bold text-dark-on-surface">
            Categorías destacadas
          </h2>
          <p className="text-[15px] leading-[22px] text-dark-on-surface-variant mt-1">
            Elegí lo que necesitás para potenciar o reparar tus dispositivos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <button
            type="button"
            onClick={() => onSelectCategory('Celulares')}
            className="text-left h-full rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4 hover:border-electric-blue hover:bg-dark-surface-container transition-colors"
          >
            <div className="w-12 h-12 rounded-full border-2 border-electric-blue bg-dark-surface-container-lowest flex items-center justify-center text-dark-primary">
              <Smartphone className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
                Celulares
              </h3>
              <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
                Equipos nuevos, liberados y con garantía oficial.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectCategory('Fundas y Cargadores')}
            className="text-left h-full rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4 hover:border-neon-violet hover:bg-dark-surface-container transition-colors"
          >
            <div className="w-12 h-12 rounded-full border-2 border-neon-violet bg-dark-surface-container-lowest flex items-center justify-center text-dark-secondary">
              <BatteryCharging className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
                Fundas y Cargadores
              </h3>
              <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
                Protección MagSafe, vidrios templados y carga rápida.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectCategory('Auriculares')}
            className="text-left h-full rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4 hover:border-electric-blue hover:bg-dark-surface-container transition-colors"
          >
            <div className="w-12 h-12 rounded-full border-2 border-electric-blue bg-dark-surface-container-lowest flex items-center justify-center text-dark-primary">
              <Headphones className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
                Auriculares
              </h3>
              <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
                Audio inalámbrico con cancelación activa de ruido.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('service')}
            className="text-left h-full rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4 hover:border-neon-violet hover:bg-dark-surface-container transition-colors"
          >
            <div className="w-12 h-12 rounded-full border-2 border-neon-violet bg-dark-surface-container-lowest flex items-center justify-center text-dark-secondary">
              <Wrench className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
                Servicio Técnico
              </h3>
              <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
                Pantallas, baterías y micro-soldadura especializada.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.4px] font-bold text-dark-on-surface">
              Productos destacados
            </h2>
            <p className="text-[15px] leading-[22px] text-dark-on-surface-variant mt-1">
              Stock real listo para despacho inmediato.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrar destacados">
            {(
              ['Todos', 'Celulares', 'Fundas y Cargadores', 'Auriculares'] as Array<
                ProductCategory | 'Todos'
              >
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={homeTab === cat}
                onClick={() => setHomeTab(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  homeTab === cat
                    ? 'bg-electric-blue text-on-electric-blue'
                    : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant hover:border-electric-blue'
                }`}
              >
                {cat}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onSelectCategory('Todos')}
              className="ml-2 text-sm font-semibold text-dark-primary hover:underline whitespace-nowrap shrink-0"
            >
              Ver catálogo completo →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Banner de Servicio Técnico */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="rounded-2xl bg-dark-surface-container-low border border-neon-violet overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-dark-surface-container min-h-[256px]">
            <ImageWithFallback
              src={BRAND_IMAGES.techLab}
              alt="Laboratorio de servicio técnico RALO Digital reparando placa bajo microscopio"
              fallbackLabel="Laboratorio RALO Digital"
              className="w-full h-64 sm:h-80 lg:h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col items-start justify-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-dark-secondary">
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Laboratorio especializado</span>
            </span>

            <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.4px] font-bold text-dark-on-surface text-balance">
              Servicio Técnico Profesional para Celulares y Notebooks
            </h2>

            <p className="text-[15px] leading-[22px] text-dark-on-surface-variant max-w-prose">
              Recuperamos tu equipo en el día con repuestos de máxima calidad y diagnóstico transparente antes de cada reparación. Mirá nuestras reparaciones en TikTok o consultanos por WhatsApp.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              <div className="p-4 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1.5">
                <Smartphone className="w-6 h-6 text-electric-blue" aria-hidden="true" />
                <span className="font-semibold text-sm text-dark-on-surface">
                  Cambio de pantallas
                </span>
                <span className="text-[13px] text-dark-on-surface-variant">
                  Módulos OLED y originales.
                </span>
              </div>
              <div className="p-4 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1.5">
                <BatteryFull className="w-6 h-6 text-dark-secondary" aria-hidden="true" />
                <span className="font-semibold text-sm text-dark-on-surface">
                  Baterías certificadas
                </span>
                <span className="text-[13px] text-dark-on-surface-variant">
                  Instalación en 60 minutos.
                </span>
              </div>
              <div className="p-4 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1.5">
                <Microscope className="w-6 h-6 text-electric-blue" aria-hidden="true" />
                <span className="font-semibold text-sm text-dark-on-surface">
                  Diagnóstico preciso
                </span>
                <span className="text-[13px] text-dark-on-surface-variant">
                  Placas, pines y software.
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl('Hola RALO Digital, necesito consultar por servicio técnico')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-neon-violet text-on-neon-violet font-semibold text-sm hover:bg-dark-secondary-container transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('service')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-semibold text-sm hover:border-electric-blue transition-colors"
              >
                <span>Ver videos de reparaciones</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
