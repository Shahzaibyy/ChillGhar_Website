// Single source of truth for brand + contact details.
// TODO: replace placeholder contact details once the domain and numbers are confirmed.
export const SITE = {
  name: 'Chill Ghar',
  url: 'https://www.chillghar.com',
  tagline: 'Chill kar. Kaam hum kar lenge.',
  description: 'Book verified women professionals for home cleaning, car and bike wash, laundry, cooking, beauty and care. Flat prices, OTP-safe visits, pay by JazzCash, Easypaisa or cash.',
  email: 'hello@chillghar.pk',
  proEmail: 'pros@chillghar.pk',
  phone: '0300 0000000',
  whatsapp: '923000000000',
  hours: 'Daily, 8am to 10pm',
  payments: ['JazzCash', 'Easypaisa', 'Cash on service', 'Card'],
};

/** Returns the configured site origin (VITE_SITE_URL), browser origin in dev, or SITE.url. */
export function getSiteUrl() {
  const configured = import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, '');
  if (configured) return configured;
  if (import.meta.env.DEV && typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return SITE.url;
}
