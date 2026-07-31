/**
 * LearnDaan design tokens (numeric form for React Native StyleSheet / props).
 * The same values are mirrored as Tailwind/NativeWind utilities in tailwind.config.js.
 * Source of truth: CLAUDE.md → Design System.
 */

export const colors = {
  primary: '#0F766E', // teal — trust, brand, primary actions
  cta: '#0F766E', // teal — actions/links share the brand colour
  accent: '#F59E0B', // amber — donation / impact moments
  success: '#10B981', // emerald — completions, verified
  background: '#FAFAF9', // warm stone app background
  surface: '#FFFFFF', // cards / sheets
  textPrimary: '#1C1917', // stone-900 text
  textSecondary: '#78716C', // stone-500 text
  border: '#E7E5E4', // subtle stone dividers / card borders
  muted: '#F5F5F4', // soft stone fill (icon chips, skeletons)
  tealSoft: '#F0FDFA', // light teal fill
  tealLine: '#CCE9E5', // light teal border
  amberSoft: '#FFFBEB', // light amber fill
  amberLine: '#FDE9B8', // light amber border
} as const;

export const radius = {
  progress: 8,
  button: 999, // pill buttons
  card: 16, // every card, uniformly
  pill: 999,
} as const;

/**
 * 8px grid — the ONLY allowed spacing values app-wide (margins, padding, gaps).
 * Reference `space.*` for inline RN styles; never a raw off-grid pixel value.
 */
export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
} as const;

export const spacing = {
  screen: 24, // horizontal screen padding (both edges)
  card: 16, // internal card padding
  section: 32, // vertical gap above a major section
  heading: 12, // gap between a section heading and its content
} as const;

/** The five type sizes — nothing outside this scale. Emphasis = weight/colour, not size. */
export const fontSize = {
  label: 11, // caption / label
  caption: 13, // secondary / supporting text
  body: 15, // body / card title
  section: 18, // section heading
  heading: 24, // display / screen title / hero number
} as const;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extrabold: 'Inter_800ExtraBold',
} as const;

/** Minimum accessible touch target (px). */
export const TOUCH_TARGET = 48;
