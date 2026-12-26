// Datos de la empresa. Todo lo que cambia entre un cliente y otro vive aquí
// (los colores están en src/index.css y los productos en src/data/productos.ts).
export const EMPRESA = {
  nombre: 'ARIAS',
  bajada: 'Supply & Logistics',
  logo: '/images/logo-casco.png',
  responsable: 'José Antonio Arias',
  telefono: '+56 9 9733 1565',
  horario: 'Lunes a viernes, 9:00 a 18:00',
} as const;

// Número de WhatsApp (código de país + número, sin "+" ni espacios).
// Se puede sobrescribir con VITE_WHATSAPP_NUMERO en un archivo .env
export const WHATSAPP_NUMERO: string = import.meta.env.VITE_WHATSAPP_NUMERO ?? '56997331565';

// Correo que recibe las cotizaciones. Se puede sobrescribir con VITE_CONTACTO_EMAIL en .env
export const CONTACTO_EMAIL: string =
  import.meta.env.VITE_CONTACTO_EMAIL ?? 'Logistica.jarias@gmail.com';

// Largo máximo del mensaje ya codificado dentro del enlace (una tilde ocupa seis
// caracteres). Algunos programas de correo cortan los enlaces cerca de los 2.000.
export const WHATSAPP_ENLACE_MAX = 3000;
export const EMAIL_ENLACE_MAX = 1800;

export const enlaceWhatsApp = (texto?: string) =>
  `https://wa.me/${WHATSAPP_NUMERO}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
