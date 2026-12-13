import { useState } from 'react';
import {
  ChevronDown,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Truck,
  X,
} from 'lucide-react';
import { BRAND_IMAGES } from '../data/seedData';
import { ProductCategory, ViewId } from '../types/store';
import { ImageWithFallback } from './ImageWithFallback';

interface HeaderProps {
  currentView: ViewId;
  searchQuery: string;
  cartItemCount: number;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onNavigate: (view: ViewId) => void;
  onSelectCategory: (cat: ProductCategory | 'Todos') => void;
  onOpenCart: () => void;
}

export function Header({
  currentView,
  searchQuery,
  cartItemCount,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  onSelectCategory,
  onOpenCart,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchQuery);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="bg-dark-surface-container-low border-b border-dark-outline-variant py-2 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[13px] leading-[18px] text-dark-on-surface-variant">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
            <span>Despachos a todo el país</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-xs text-dark-secondary">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Garantía oficial en equipos y reparaciones</span>
          </span>
        </div>
      </div>

      {/* Unified Sticky Header */}
      <header className="sticky top-0 z-40 bg-dark-background/95 backdrop-blur-sm border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="shrink-0 flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-electric-blue rounded"
            aria-label="RALO Digital Inicio"
          >
            <ImageWithFallback
              src={BRAND_IMAGES.logo}
              alt="RALO Digital — Tecnología y Servicio Técnico"
              fallbackLabel="RALO Digital"
              className="h-10 w-auto max-w-[160px] object-contain rounded-sm"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
            <div className="relative group">
              <button
                type="button"
                onClick={() => onSelectCategory('Celulares')}
                className="inline-flex items-center gap-1 px-3 py-2 rounded text-sm font-semibold text-dark-on-surface hover:text-dark-primary hover:bg-dark-surface-container-low transition-colors whitespace-nowrap shrink-0"
              >
                <span>Celulares</span>
                <ChevronDown className="w-4 h-4 text-dark-outline" aria-hidden="true" />
              </button>
              <div className="hidden group-hover:flex group-focus-within:flex flex-col absolute left-0 top-full pt-2 w-56 z-50">
                <div className="rounded-xl bg-dark-surface-container-high border border-dark-outline-variant p-2 flex flex-col gap-1 shadow-xl">
                  <button
                    type="button"
                    onClick={() => onSelectCategory('Celulares')}
                    className="text-left px-3 py-2 rounded text-[13px] text-dark-on-surface hover:bg-dark-surface-container-highest hover:text-dark-primary transition-colors"
                  >
                    iPhone Sellados
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('Celulares')}
                    className="text-left px-3 py-2 rounded text-[13px] text-dark-on-surface hover:bg-dark-surface-container-highest hover:text-dark-primary transition-colors"
                  >
                    Samsung Galaxy
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('Celulares')}
                    className="text-left px-3 py-2 rounded text-[13px] text-dark-on-surface hover:bg-dark-surface-container-highest hover:text-dark-primary transition-colors"
                  >
                    Xiaomi 5G
                  </button>
                </div>
              </div>
            </div>

            <div className="relative group">
              <button
                type="button"
                onClick={() => onSelectCategory('Fundas y Cargadores')}
                className="inline-flex items-center gap-1 px-3 py-2 rounded text-sm font-semibold text-dark-on-surface hover:text-dark-primary hover:bg-dark-surface-container-low transition-colors whitespace-nowrap shrink-0"
              >
                <span>Accesorios</span>
                <ChevronDown className="w-4 h-4 text-dark-outline" aria-hidden="true" />
              </button>
              <div className="hidden group-hover:flex group-focus-within:flex flex-col absolute left-0 top-full pt-2 w-56 z-50">
                <div className="rounded-xl bg-dark-surface-container-high border border-dark-outline-variant p-2 flex flex-col gap-1 shadow-xl">
                  <button
                    type="button"
                    onClick={() => onSelectCategory('Fundas y Cargadores')}
                    className="text-left px-3 py-2 rounded text-[13px] text-dark-on-surface hover:bg-dark-surface-container-highest hover:text-dark-primary transition-colors"
                  >
                    Fundas MagSafe y Vidrios
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('Fundas y Cargadores')}
                    className="text-left px-3 py-2 rounded text-[13px] text-dark-on-surface hover:bg-dark-surface-container-highest hover:text-dark-primary transition-colors"
                  >
                    Cargadores Rápidos GaN
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('Auriculares')}
                    className="text-left px-3 py-2 rounded text-[13px] text-dark-on-surface hover:bg-dark-surface-container-highest hover:text-dark-primary transition-colors"
                  >
                    Auriculares y Audio
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectCategory('Notebooks y Hubs')}
              className="inline-flex items-center gap-1 px-3 py-2 rounded text-sm font-semibold text-dark-on-surface hover:text-dark-primary hover:bg-dark-surface-container-low transition-colors whitespace-nowrap shrink-0"
            >
              <span>Notebooks</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('service')}
              className={`inline-flex items-center gap-1 px-3 py-2 rounded text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                currentView === 'service'
                  ? 'bg-dark-surface-container-low border border-neon-violet text-dark-secondary'
                  : 'text-dark-secondary hover:bg-dark-surface-container-low'
              }`}
            >
              <span>Servicio Técnico</span>
            </button>
          </nav>

          {/* Searchbar */}
          <div className="hidden md:block flex-1 max-w-sm">
            <form onSubmit={handleFormSubmit} role="search" className="relative flex items-center w-full">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Buscar productos"
                placeholder="Buscar celulares, fundas, cargadores..."
                className="w-full pl-4 pr-11 py-2 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[13px] text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              />
              <button
                type="submit"
                aria-label="Buscar"
                className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded text-dark-on-surface-variant hover:text-dark-primary transition-colors"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Right Actions: Admin + Cart + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                currentView === 'admin'
                  ? 'border-neon-violet bg-dark-surface-container-high text-dark-secondary'
                  : 'border-dark-outline-variant bg-dark-surface-container text-dark-on-surface-variant hover:border-neon-violet hover:text-dark-secondary'
              }`}
              title="Panel Administrador"
            >
              <Settings className="w-4 h-4" aria-hidden="true" />
              <span>Admin</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Abrir carrito de compras"
              className="relative inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-semibold text-sm hover:border-electric-blue hover:bg-dark-surface-container-high transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingCart className="w-4 h-4 text-dark-primary" aria-hidden="true" />
              <span className="hidden sm:inline">Carrito</span>
              <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-electric-blue text-on-electric-blue font-mono text-xs tabular-nums">
                {cartItemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-electric-blue"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-4 py-4 flex flex-col gap-3">
            <form onSubmit={handleFormSubmit} role="search" className="relative flex items-center w-full">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Buscar productos en móvil"
                placeholder="Buscar productos..."
                className="w-full pl-4 pr-11 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Buscar"
                className="absolute right-2 inline-flex items-center justify-center w-8 h-8 text-dark-on-surface-variant"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onNavigate('home');
                  setMobileOpen(false);
                }}
                className="text-left px-3 py-2.5 rounded-lg bg-dark-surface-container text-sm font-medium text-dark-on-surface"
              >
                Inicio
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('Todos');
                  setMobileOpen(false);
                }}
                className="text-left px-3 py-2.5 rounded-lg bg-dark-surface-container text-sm font-medium text-dark-on-surface"
              >
                Catálogo
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('service');
                  setMobileOpen(false);
                }}
                className="text-left px-3 py-2.5 rounded-lg bg-dark-surface-container text-sm font-medium text-dark-secondary"
              >
                Servicio Técnico
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('admin');
                  setMobileOpen(false);
                }}
                className="text-left px-3 py-2.5 rounded-lg bg-dark-surface-container text-sm font-medium text-dark-primary"
              >
                Panel Admin
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
