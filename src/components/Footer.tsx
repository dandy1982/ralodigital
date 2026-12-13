import { Camera, Clock, Mail, MapPin, MessageCircle, PlayCircle } from 'lucide-react';
import { BRAND_IMAGES } from '../data/seedData';
import { ProductCategory, ViewId } from '../types/store';
import { buildWhatsAppUrl } from '../utils/format';
import { ImageWithFallback } from './ImageWithFallback';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
  onSelectCategory: (cat: ProductCategory | 'Todos') => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-dark-surface-container-low border-t border-dark-outline-variant pt-8 pb-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-dark-outline-variant">
          {/* Brand & Social */}
          <div className="flex flex-col gap-4">
            <ImageWithFallback
              src={BRAND_IMAGES.logo}
              alt="RALO Digital"
              fallbackLabel="RALO Digital"
              className="h-9 w-auto object-contain self-start rounded-sm"
            />
            <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
              Venta de celulares, accesorios originales y laboratorio de servicio técnico especializado.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('service')}
                aria-label="Galería de trabajos RALO Digital"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface-variant hover:border-neon-violet hover:text-dark-secondary transition-colors"
              >
                <Camera className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppUrl('Hola RALO Digital, quiero hacer una consulta')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de RALO Digital"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface-variant hover:border-electric-blue hover:text-dark-primary transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('service')}
                aria-label="Videos de reparaciones RALO Digital"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface-variant hover:border-electric-blue hover:text-dark-primary transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
              Enlaces rápidos
            </h3>
            <ul className="flex flex-col gap-2 text-[13px] text-dark-on-surface-variant items-start">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Celulares')}
                  className="hover:text-dark-primary transition-colors"
                >
                  Celulares
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Fundas y Cargadores')}
                  className="hover:text-dark-primary transition-colors"
                >
                  Fundas y Cargadores
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Auriculares')}
                  className="hover:text-dark-primary transition-colors"
                >
                  Auriculares
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('service')}
                  className="hover:text-dark-secondary transition-colors"
                >
                  Servicio Técnico
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="hover:text-dark-primary transition-colors"
                >
                  Panel Administrador
                </button>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-lg font-semibold text-dark-on-surface">Contacto</h3>
            <ul className="flex flex-col gap-2.5 text-[13px] text-dark-on-surface-variant">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-dark-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>Blvd. Roca 2, Alejandro Roca, Córdoba</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
                <span>Lun a Vie 9 a 19 hs · Sáb 8 a 12 hs</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
                <span>hola@ralodigital.com.ar</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl('Hola RALO Digital')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-dark-primary transition-colors tabular-nums"
                >
                  +5493585729556
                </a>
              </li>
            </ul>
          </div>

          {/* Medios de pago */}
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
              Medios de pago
            </h3>
            <p className="text-[13px] text-dark-on-surface leading-relaxed">
              Mercado Pago · Visa · Mastercard · Transferencia · Modo
            </p>
            <p className="text-[13px] text-dark-on-surface-variant">
              Hasta 6 cuotas sin interés y 10% de descuento por transferencia.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-2 text-[13px] text-dark-outline">
          <span>© 2026 RALO Digital. Todos los derechos reservados.</span>
          <span>Checkout integrado con Tiendanube</span>
        </div>
      </div>
    </footer>
  );
}
