/**
 * ClipCause design tokens (numeric form for React Native StyleSheet / props).
 * The same values are mirrored as Tailwind/NativeWind utilities in tailwind.config.js.
 * Source of truth: CLAUDE.md → Design System.
 */

export const colors = {
  primary: '#1E3A5F', // deep navy — trust, focus
  cta: '#3B82F6', // electric blue — actions, links
  accent: '#FF6B6B', // coral — donation moments, hearts
  success: '#14B8A6', // teal — completions
  background: '#F8FAFC', // off-white app background
  surface: '#FFFFFF', // cards / sheets
  textPrimary: '#0F172A', // deep navy text
  textSecondary: '#64748B', // slate text
  border: '#E2E8F0', // subtle dividers / card borders
  muted: '#F1F5F9', // soft neutral fill (icon chips, skeletons)
} as const;

export const radius = {
  progress: 8,
  button: 12,
  card: 16,
  pill: 20,
} as const;

export const spacing = {
  screen: 16, // horizontal screen padding
  card: 16, // internal card padding
  section: 24, // vertical gap between sections
} as const;

export const fontSize = {
  label: 12,
  caption: 14,
  body: 16,
  section: 18,
  heading: 24,
} as const;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

/** Minimum accessible touch target (px). */
export const TOUCH_TARGET = 48;
