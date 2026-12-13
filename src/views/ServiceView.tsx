import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Eye,
  Laptop,
  MessageCircle,
  Play,
  PlayCircle,
  Smartphone,
  Wrench,
  X,
} from 'lucide-react';
import { BRAND_IMAGES, TIKTOK_VIDEOS } from '../data/seedData';
import { ServiceRequest, TikTokVideo } from '../types/store';
import { buildWhatsAppUrl } from '../utils/format';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface ServiceViewProps {
  onSubmitServiceRequest: (req: Omit<ServiceRequest, 'id' | 'createdAt'>) => void;
}

export function ServiceView({ onSubmitServiceRequest }: ServiceViewProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLElement>(null);

  const [activeVideo, setActiveVideo] = useState<TikTokVideo | null>(null);
  const [deviceType, setDeviceType] = useState<'Celular' | 'Notebook' | 'Tablet'>('Celular');
  const [model, setModel] = useState('');
  const [issue, setIssue] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  useEffect(() => {
    if (!activeVideo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeVideo]);

  const scrollCarousel = (direction: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 312, behavior: 'smooth' });
  };

  const handleRequestRepairFromVideo = (vid: TikTokVideo) => {
    setDeviceType(vid.deviceType);
    setModel(vid.suggestedModel);
    setIssue(vid.title);
    setActiveVideo(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!model.trim() || !issue.trim()) return;
    onSubmitServiceRequest({
      deviceType,
      model: model.trim(),
      issue: issue.trim(),
    });
    setSubmittedMessage(
      `Consulta registrada para ${deviceType} (${model.trim()}). También podés abrir WhatsApp directo.`
    );
  };

  const whatsappQuery = buildWhatsAppUrl(
    `Hola RALO Digital, necesito presupuesto de servicio técnico. Equipo: ${deviceType} ${
      model || '(a definir)'
    }. Falla: ${issue || '(consulta general)'}`
  );

  return (
    <div>
      {/* Hero de Servicio Técnico */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-8 pb-16">
        <div className="rounded-2xl bg-dark-surface-container-low border border-neon-violet overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col items-start justify-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-dark-secondary">
              <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Laboratorio RALO Digital</span>
            </span>
            <h1 className="font-headline text-[32px] leading-[38px] lg:text-[48px] lg:leading-[54px] tracking-[-0.75px] font-extrabold text-dark-on-surface text-balance">
              Reparación profesional con garantía escrita
            </h1>
            <p className="text-[15px] leading-[22px] text-dark-on-surface-variant max-w-prose">
              Cambio de pantallas originales, baterías certificadas, microsoldadura de placa y mantenimiento de notebooks en Alejandro Roca, Córdoba.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors"
              >
                <span>Solicitar presupuesto</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hola RALO Digital, necesito consultar por servicio técnico'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-neon-violet bg-dark-surface-container text-dark-secondary font-semibold text-sm hover:bg-dark-surface-container-high transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp directo</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-dark-surface-container min-h-[288px]">
            <ImageWithFallback
              src={BRAND_IMAGES.techLab}
              alt="Técnico de RALO Digital trabajando en placa bajo microscopio"
              fallbackLabel="Laboratorio RALO Digital"
              className="w-full h-72 sm:h-96 lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Carrusel de Videos de TikTok */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-dark-primary">
              <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>@ralodigital.tech en TikTok</span>
            </span>
            <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.4px] font-bold text-dark-on-surface">
              Reparaciones reales paso a paso
            </h2>
            <p className="text-[15px] leading-[22px] text-dark-on-surface-variant">
              Mirá cómo trabaja nuestro equipo técnico en el laboratorio antes de traer tu dispositivo.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Videos anteriores"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-electric-blue hover:text-dark-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Siguientes videos"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-electric-blue hover:text-dark-primary transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
          role="region"
          aria-label="Carrusel de videos de TikTok de reparaciones"
        >
          {TIKTOK_VIDEOS.map((vid) => (
            <article
              key={vid.id}
              className="w-64 sm:w-72 shrink-0 snap-start rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant hover:border-neon-violet overflow-hidden flex flex-col transition-colors"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="relative aspect-[9/16] w-full bg-dark-surface-container overflow-hidden text-left group focus-visible:outline-2 focus-visible:outline-electric-blue"
                aria-label={`Reproducir video de TikTok: ${vid.title}`}
              >
                <ImageWithFallback
                  src={vid.image}
                  alt={vid.title}
                  fallbackLabel={vid.title}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                />

                {/* Top Bar: Handle + Duration */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-dark-background/85 border border-dark-outline-variant text-xs font-medium text-dark-on-surface">
                    @ralodigital.tech
                  </span>
                  <span className="px-2 py-0.5 rounded bg-dark-background/85 font-mono text-xs text-dark-on-surface tabular-nums">
                    {vid.duration}
                  </span>
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-dark-background/80 border border-electric-blue text-dark-on-surface flex items-center justify-center group-hover:bg-electric-blue transition-colors">
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Scrim + Title + Views */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark-background via-dark-background/85 to-transparent p-4 flex flex-col gap-1.5">
                  <h3 className="font-semibold text-[16px] leading-[22px] text-dark-on-surface text-balance">
                    {vid.title}
                  </h3>
                  <div className="flex items-center justify-between text-[13px] text-dark-on-surface-variant">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Eye className="w-3.5 h-3.5 text-dark-secondary" aria-hidden="true" />
                      <span>{vid.views}</span>
                    </span>
                    <span className="text-xs font-semibold text-dark-primary">Ver video</span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Especialidades del Laboratorio */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="mb-6">
          <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.4px] font-bold text-dark-on-surface">
            ¿Qué reparamos?
          </h2>
          <p className="text-[15px] leading-[22px] text-dark-on-surface-variant mt-1">
            Repuestos seleccionados y pruebas de control de calidad en cada entrega.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <article className="h-full rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-electric-blue bg-dark-surface-container-lowest flex items-center justify-center text-dark-primary">
              <Smartphone className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
              Pantallas y Módulos
            </h3>
            <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
              Módulos OLED originales y programación de True Tone / Face ID.
            </p>
          </article>

          <article className="h-full rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-neon-violet bg-dark-surface-container-lowest flex items-center justify-center text-dark-secondary">
              <BatteryCharging className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
              Cambio de Baterías
            </h3>
            <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
              Baterías de alta capacidad con sellado hermético en 60 minutos.
            </p>
          </article>

          <article className="h-full rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-electric-blue bg-dark-surface-container-lowest flex items-center justify-center text-dark-primary">
              <Cpu className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
              Microsoldadura
            </h3>
            <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
              Reparación de placas, IC de carga, audio y equipos mojados.
            </p>
          </article>

          <article className="h-full rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-neon-violet bg-dark-surface-container-lowest flex items-center justify-center text-dark-secondary">
              <Laptop className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-lg font-semibold text-dark-on-surface">
              Notebooks y Mac
            </h3>
            <p className="text-[13px] leading-[18px] text-dark-on-surface-variant">
              Limpieza térmica, pasta MX-6, upgrade SSD y cambio de teclados.
            </p>
          </article>
        </div>
      </section>

      {/* Formulario Rápido de Turno / Diagnóstico */}
      <section ref={formRef} className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs font-semibold text-dark-secondary">
              Diagnóstico en 15 minutos
            </span>
            <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.4px] font-bold text-dark-on-surface text-balance">
              Consultá el costo de tu reparación
            </h2>
            <p className="text-[15px] leading-[22px] text-dark-on-surface-variant">
              Indicá el modelo de tu equipo y la falla para recibir un presupuesto estimado y coordinar turno en Alejandro Roca, Córdoba.
            </p>
            <div className="flex flex-col gap-2 text-[13px] text-dark-on-surface-variant pt-1">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                <span>Diagnóstico inicial sin cargo</span>
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                <span>Garantía escrita de 90 días</span>
              </span>
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="srv-device" className="text-xs font-medium text-dark-on-surface-variant">
                Tipo de equipo
              </label>
              <select
                id="srv-device"
                value={deviceType}
                onChange={(e) =>
                  setDeviceType(e.target.value as 'Celular' | 'Notebook' | 'Tablet')
                }
                className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface focus:border-electric-blue focus:outline-none"
              >
                <option value="Celular">Celular (iPhone / Android)</option>
                <option value="Notebook">Notebook / MacBook</option>
                <option value="Tablet">iPad / Tablet</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="srv-model" className="text-xs font-medium text-dark-on-surface-variant">
                Marca y modelo
              </label>
              <input
                id="srv-model"
                type="text"
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="Ej. iPhone 14 Pro / Galaxy S23"
                className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label htmlFor="srv-issue" className="text-xs font-medium text-dark-on-surface-variant">
                ¿Qué problema presenta?
              </label>
              <input
                id="srv-issue"
                type="text"
                required
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                placeholder="Ej. Pantalla astillada, no carga, batería dura poco..."
                className="w-full px-4 py-2.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-[15px] text-dark-on-surface placeholder:text-dark-outline focus:border-electric-blue focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-neon-violet text-on-neon-violet font-semibold text-sm hover:bg-dark-secondary-container transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Registrar consulta</span>
              </button>
              <a
                href={whatsappQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-semibold text-sm hover:border-electric-blue transition-colors"
              >
                <span>Abrir WhatsApp</span>
              </a>
            </div>

            {submittedMessage && (
              <p className="sm:col-span-2 text-[13px] text-on-success-container bg-success-container px-4 py-2.5 rounded-lg">
                {submittedMessage}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* TikTok Video Preview Modal */}
      {activeVideo && (
        <>
          <div
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 bg-dark-background/85 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tiktok-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-md rounded-2xl bg-dark-surface-container-low border border-neon-violet overflow-hidden flex flex-col shadow-2xl">
              <header className="flex items-center justify-between p-4 border-b border-dark-outline-variant">
                <div className="flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 text-dark-secondary" aria-hidden="true" />
                  <h3 id="tiktok-modal-title" className="font-headline text-lg font-semibold text-dark-on-surface">
                    {activeVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Cerrar video"
                  className="w-9 h-9 rounded-lg border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:border-electric-blue inline-flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </header>

              <div className="relative aspect-[9/12] bg-dark-surface-container overflow-hidden">
                <ImageWithFallback
                  src={activeVideo.image}
                  alt={activeVideo.title}
                  fallbackLabel={activeVideo.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-background via-dark-background/25 to-transparent flex flex-col justify-end p-5 gap-1">
                  <span className="text-xs font-semibold text-dark-secondary">@ralodigital.tech</span>
                  <p className="text-[15px] text-dark-on-surface">{activeVideo.desc}</p>
                </div>
              </div>

              <footer className="p-4 flex items-center justify-between gap-4 bg-dark-surface-container">
                <span className="text-xs font-mono text-dark-on-surface-variant tabular-nums">
                  {activeVideo.views} · {activeVideo.duration}
                </span>
                <button
                  type="button"
                  onClick={() => handleRequestRepairFromVideo(activeVideo)}
                  className="px-4 py-2 rounded-lg bg-electric-blue text-on-electric-blue font-semibold text-sm hover:bg-dark-primary-container transition-colors"
                >
                  Quiero esta reparación
                </button>
              </footer>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
