export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
  blush: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'negarinn',
  persianName: 'نگارین استایل',
  latinName: 'NEGARINN',
  domainTitle: 'پوشاک زنانه و دخترانه، تیشرت و شومیز باکسی',
  slogan: 'استایل خاص، برش باکسی و راحتی روزمره',
  description:
    'پیش‌نمایش فروشگاه اینترنتی نگارین استایل؛ عرضه‌کننده انواع تیشرت، تیشرت باکسی، شومیز و شومیز باکسی زنانه و دخترانه با تمرکز بر مدل‌های خاص، تن‌خور راحت و استایل کژوال، اسپرت و روزمره.',
  previewNotice: 'پیشنمایش طراحی نگارین استایل؛ محصولات، قیمتها و موجودی نمایشی و نمونهاند.',
  logoUrl: `${BASE}assets/aistudio/768398879_18077962268401668_11715191372601246_n_d2934af6.jpg`,
  palette: {
    primary: '#c24976',
    primaryHover: '#a4335d',
    primarySoft: 'rgba(194, 73, 118, 0.12)',
    secondary: '#2f7a65',
    background: '#fff9fb',
    surface: '#ffffff',
    surfaceAlt: '#fdeff3',
    text: '#3a1b28',
    muted: '#6d3f53',
    border: '#f3d5df',
    dark: '#b83d6a',
    darkElevated: '#a4335d',
    blush: '#f5c6d1',
  },
  searchKeywords: [
    'تیشرت باکسی',
    'شومیز باکسی',
    'شومیز راه‌راه',
    'تیشرت اسپرت',
    'تیشرت روزمره',
    'شومیز لینن',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
  root.style.setProperty('--brand-blush', palette.blush);
}
