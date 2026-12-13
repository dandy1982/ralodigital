import { WHATSAPP_NUMBER } from '../data/seedData';

export function formatARS(amount: number): string {
  return '$' + Math.round(amount).toLocaleString('es-AR');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
