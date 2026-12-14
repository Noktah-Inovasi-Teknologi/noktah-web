// Each brand's own palette, taken from its live site. Shared by the home page and /brands.
// The logos have dark lettering, so they always sit on a white plate.
export const BRANDS = [
  {
    id: 'eskala',
    name: 'Eskala',
    url: 'https://eskala.id',
    host: 'eskala.id',
    logo: '/images/brands/eskala-horizontal-primary.svg',
    gradient: 'linear-gradient(135deg, #4A90E2, #2E5BBA)',
    accent: '#FF6B35',
    ink: '#2E5BBA',
    inkDark: '#7FB3F0',
  },
  {
    id: 'venyu',
    name: 'Venyu',
    url: 'https://venyu.co.id',
    host: 'venyu.co.id',
    logo: '/images/brands/venyu-horizontal-light.svg',
    gradient: 'linear-gradient(135deg, #1A1A17, #2F2F28)',
    accent: '#CFFF4A',
    // the lime is too pale for text on white, so light mode uses a deeper cast
    ink: '#5C7A00',
    inkDark: '#CFFF4A',
  },
] as const

export type Brand = (typeof BRANDS)[number]

/** CSS custom properties for a brand, read by the .brand-ink rule in main.css. */
export const brandVars = (b: Brand) => ({ '--brand-ink': b.ink, '--brand-ink-dark': b.inkDark, '--brand-accent': b.accent })
