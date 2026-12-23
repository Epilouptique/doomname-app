import { useHighContrast } from '../lib/a11y';

export const Colors = {
  light: {
    bg: '#f9f9f8',
    surface: '#ffffff',
    surface2: '#f5f4f0',
    text: '#1a1a18',
    textMuted: '#6b6b67',
    textDim: '#6f6f69',
    border: 'rgba(0,0,0,0.08)',
    borderMd: 'rgba(0,0,0,0.13)',
    inputBorder: '#cfccc4',
    onFill: '#ffffff', // texte / icône posé sur accent, success ou danger
    accent: '#d97757',
    accentHover: '#c96644',
    accentDim: 'rgba(217,119,87,0.10)',
    success: '#1d9e75',
    successDim: 'rgba(29,158,117,0.10)',
    successBorder: 'rgba(29,158,117,0.25)',
    danger: '#e24b4a',
    dangerDim: 'rgba(226,75,74,0.10)',
    dangerBorder: 'rgba(226,75,74,0.25)',
    warning: '#ba7517',
    warningDim: 'rgba(186,117,23,0.10)',
    warningBorder: 'rgba(186,117,23,0.25)',
    info: '#185fa5',
    infoDim: 'rgba(24,95,165,0.10)',
    infoBorder: 'rgba(24,95,165,0.25)',
  },
  dark: {
    bg: '#0f0f0e',
    surface: '#1a1a18',
    surface2: '#222220',
    text: '#eceae4',
    textMuted: '#8a8880',
    textDim: '#85837b',
    border: 'rgba(255,255,255,0.07)',
    borderMd: 'rgba(255,255,255,0.12)',
    inputBorder: '#46443f',
    onFill: '#ffffff',
    accent: '#e08060',
    accentHover: '#ea9070',
    accentDim: 'rgba(224,128,96,0.12)',
    success: '#34c97a',
    successDim: 'rgba(52,201,122,0.10)',
    successBorder: 'rgba(52,201,122,0.25)',
    danger: '#f26b6a',
    dangerDim: 'rgba(242,107,106,0.10)',
    dangerBorder: 'rgba(242,107,106,0.25)',
    warning: '#ef9f27',
    warningDim: 'rgba(239,159,39,0.10)',
    warningBorder: 'rgba(239,159,39,0.25)',
    info: '#378add',
    infoDim: 'rgba(55,138,221,0.12)',
    infoBorder: 'rgba(55,138,221,0.25)',
  },
} as const;

export type ColorSchemeColors = Record<keyof typeof Colors.light, string>;

// Palettes appliquées quand « Augmenter le contraste » est actif dans le système :
// texte ≥ 4,5:1 et contours / icônes ≥ 3:1. La charte par défaut (terracotta
// #d97757, ~3:1 avec du blanc) reste inchangée pour les autres utilisateurs.
export const HighContrast: Record<'light' | 'dark', ColorSchemeColors> = {
  light: {
    ...Colors.light,
    textMuted: '#4a4a46',
    textDim: '#565651',
    borderMd: '#7d7d76',
    inputBorder: '#7d7d76',
    accent: '#9c4222',
    accentHover: '#853619',
    success: '#0f6b4d',
    danger: '#b3261e',
    warning: '#7d4c08',
    info: '#124a81',
  },
  dark: {
    ...Colors.dark,
    textMuted: '#bcbab2',
    textDim: '#aaa8a0',
    borderMd: '#7d7b74',
    inputBorder: '#7d7b74',
    onFill: '#0f0f0e',
    accent: '#ee9a7d',
    accentHover: '#f4ae96',
    success: '#4cd98f',
    danger: '#ff8a88',
    info: '#6fb0f0',
  },
};

export function useColors(dark: boolean): ColorSchemeColors {
  const highContrast = useHighContrast();
  return (highContrast ? HighContrast : Colors)[dark ? 'dark' : 'light'];
}

export const Radius = {
  sm: 8,
  md: 10,
  lg: 14,
} as const;

export const Fonts = {
  doom: 'AmazDoom',
  sans: undefined, // System sans-serif
  mono: 'monospace',
} as const;
