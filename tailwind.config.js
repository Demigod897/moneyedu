/** @type {import('tailwindcss').Config} */
module.exports = {
  // ClipCause is mobile-first; classes live in the Expo Router app + components.
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // LearnDaan design system: teal + amber on warm stone (see CLAUDE.md).
        primary: '#0F766E', // teal — trust, brand, primary actions
        cta: '#0F766E', // teal — actions/links share the brand colour
        accent: '#F59E0B', // amber — donation / impact moments
        success: '#10B981', // emerald — completions, verified
        background: '#FAFAF9', // warm stone app background
        surface: '#FFFFFF', // cards / sheets
        border: '#E7E5E4', // subtle stone dividers / card borders
        muted: '#F5F5F4', // soft stone fill (icon chips, skeletons)
        // Tinted surfaces used by cards/chips in the LearnDaan design.
        'teal-soft': '#F0FDFA', // light teal fill
        'teal-line': '#CCE9E5', // light teal border
        'amber-soft': '#FFFBEB', // light amber fill
        'amber-line': '#FDE9B8', // light amber border
        text: {
          primary: '#1C1917', // stone-900 text
          secondary: '#78716C', // stone-500 text
        },
      },
      fontFamily: {
        // Inter loaded via @expo-google-fonts/inter in the root layout.
        // Custom keys avoid colliding with Tailwind's font-weight utilities.
        inter: ['Inter_400Regular'],
        'inter-medium': ['Inter_500Medium'],
        'inter-semibold': ['Inter_600SemiBold'],
        'inter-bold': ['Inter_700Bold'],
        'inter-extrabold': ['Inter_800ExtraBold'],
      },
      fontSize: {
        // THE type scale — exactly five sizes, nothing outside this. Emphasis comes from
        // weight/colour, never a new size. (label 11 / caption 13 / body 15 / section 18 / heading 24)
        label: ['11px', { lineHeight: '16px' }], // caption / label — 11, weight 500
        caption: ['13px', { lineHeight: '18px' }], // secondary / supporting — 13, weight 400
        body: ['15px', { lineHeight: '22px' }], // body / card title — 15, weight 500–600
        section: ['18px', { lineHeight: '26px' }], // section heading — 18, weight 600
        heading: ['24px', { lineHeight: '30px' }], // display / screen title / hero number — 24, weight 700
      },
      borderRadius: {
        progress: '8px',
        button: '999px', // LearnDaan uses fully-rounded pill buttons
        card: '16px', // every card, uniformly
        pill: '999px',
      },
      spacing: {
        // 8px grid — the ONLY allowed spacing values: 4 8 12 16 24 32 48.
        // Numeric utilities (p-1..p-12) map to the grid; use these named tokens for layout roles.
        screen: '24px', // horizontal screen padding (both edges) — content never touches the edge
        card: '16px', // internal card padding
        section: '32px', // vertical gap ABOVE a major section
        heading: '12px', // gap between a section heading and its content
      },
      minHeight: {
        touch: '48px', // accessibility minimum touch target (primary actions)
      },
    },
  },
  plugins: [],
};
