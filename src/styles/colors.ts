/**
 * Arth Compliance Solutions - Color Palette
 * Following 60/30/10 Rule:
 * - Primary (60%): Dark blue/gray for professional base
 * - Secondary (30%): Soft neutrals for cards/sections
 * - Accent (10%): Neon emerald for highlights, CTAs, hover effects
 */

export const colors = {
  // Primary (60%) - Dark professional base
  primary: {
    DEFAULT: '#181C20',
    lighter: '#2A2F35',
    darker: '#0F1215',
  },

  // Secondary (30%) - Soft neutrals
  secondary: {
    DEFAULT: '#F5F6FA',
    gray: '#E5E7EB',
    darkGray: '#6B7280',
  },

  // Accent (10%) - Neon emerald
  accent: {
    DEFAULT: '#34D399',
    light: '#6EE7B7',
    dark: '#10B981',
    glow: 'rgba(52, 211, 153, 0.3)',
  },

  // Optional secondary accent
  accentOrange: {
    DEFAULT: '#F97316',
    light: '#FB923C',
    dark: '#EA580C',
  },

  accentTeal: {
    DEFAULT: '#14B8A6',
    light: '#2DD4BF',
    dark: '#0D9488',
  },

  // Text colors
  text: {
    primary: '#181C20',
    secondary: '#6B7280',
    light: '#9CA3AF',
    inverse: '#FFFFFF',
  },
} as const;

export type ColorTheme = typeof colors;
