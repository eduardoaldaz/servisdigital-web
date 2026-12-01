export const SITE = {
  name: 'Servis Digital',
  wordmark: ['Servis', 'Digital'] as const,
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://servisdigital.com').replace(/\/$/, ''),
  tagline: 'IA aplicada a tu empresa',
  description:
    'Implementamos inteligencia artificial en empresas: levantamos tus procesos, los rediseñamos con IA y construimos el software a medida que los hace funcionar. Para pymes, estés donde estés.',
  email: 'hola@servisdigital.com',
  founder: { name: 'Eduardo Aldaz', url: 'https://eduardoaldaz.servisdigital.com' },
  /** Legal holder shown in the legal pages. Add the NIF and address once the business is registered. */
  titular: 'Eduardo Aldaz',
  /** Shown in the footer: where we are, and that we work remotely with any Spanish-speaking company. */
  countries: ['España', 'Ecuador', 'En remoto'],
  /** Cloudflare Web Analytics (cookieless, no consent banner needed). Public beacon token. */
  cfAnalyticsToken: process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN || 'b6e3231c74ee4d36bdb3c27278800e5f',
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || null,
  whatsapp: {
    EC: process.env.NEXT_PUBLIC_WHATSAPP_EC || null,
    ES: process.env.NEXT_PUBLIC_WHATSAPP_ES || null,
  },
};

/** Official social profiles (footer icons and schema.org sameAs). */
export const SOCIAL = [
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/servisdigital/' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/servisdigital.es/' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61596767165466' },
] as const;

export const NAV = [
  { href: '/servicios', label: 'Servicios' },
  { href: '/sectores', label: 'Sectores' },
  { href: '/productos', label: 'Productos' },
  { href: '/metodo', label: 'Cómo trabajamos' },
  { href: '/blog', label: 'Blog' },
];

export function whatsappLink(number: string, text: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
