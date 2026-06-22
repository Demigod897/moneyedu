/** @type {import('tailwindcss').Config} */
module.exports = {
  // ClipCause is mobile-first; classes live in the Expo Router app + components.
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // From the ClipCause design system (see CLAUDE.md).
        primary: '#1E3A5F', // deep navy — trust, focus
        cta: '#3B82F6', // electric blue — actions, links
        accent: '#FF6B6B', // coral — donation moments, hearts
        success: '#14B8A6', // teal — completions
        background: '#F8FAFC', // off-white app background
        surface: '#FFFFFF', // cards / sheets
        border: '#E2E8F0', // subtle dividers / card borders (mirrors tokens.ts)
        muted: '#F1F5F9', // soft neutral fill (icon chips, skeletons)
        text: {
          primary: '#0F172A', // deep navy text
          secondary: '#64748B', // slate text
        },
      },
      fontFamily: {
        // Inter loaded via @expo-google-fonts/inter in the root layout.
        // Custom keys avoid colliding with Tailwind's font-weight utilities.
        inter: ['Inter_400Regular'],
        'inter-medium': ['Inter_500Medium'],
        'inter-semibold': ['Inter_600SemiBold'],
        'inter-bold': ['Inter_700Bold'],
      },
      fontSize: {
        // Type scale from the design system.
        label: ['12px', { lineHeight: '16px' }],
        caption: ['14px', { lineHeight: '20px' }],
        body: ['16px', { lineHeight: '24px' }],
        section: ['18px', { lineHeight: '26px' }],
        heading: ['24px', { lineHeight: '32px' }],
      },
      borderRadius: {
        progress: '8px',
        button: '12px',
        card: '16px',
        pill: '20px',
      },
      spacing: {
        // Named layout tokens (alongside Tailwind's default numeric scale).
        screen: '16px', // horizontal screen padding
        card: '16px', // internal card padding
        section: '24px', // vertical gap between sections
      },
      minHeight: {
        touch: '48px', // accessibility minimum touch target
      },
    },
  },
  plugins: [],
};
