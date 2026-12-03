/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#F7F5F2',
          secondary: '#EFECE5',
          blueSection: '#F6ECE6',
          card: '#FFFFFF',
          hover: '#F5F2EC',
          surface: '#F7F5F2',
          subtle: '#EFECE6',
        },
        border: {
          DEFAULT: '#E6E1DA',
          subtle: '#EFECE6',
          accent: '#B84A24',
          skyLight: '#FFECE7',
          active: '#973311',
        },
        accent: {
          DEFAULT: '#B84A24', // Warm Terracotta
          hover: '#973311',
          light: '#D96B43',
          subtle: '#FFECE7',
          border: '#E6E1DA',
          dark: '#973311',
        },
        text: {
          primary: '#181816',   // Warm Charcoal Ink
          secondary: '#524D49', // Warm Slate
          muted: '#78726C',     // Warm Outline/Muted
          light: '#A68B83',
          faint: '#E6E1DA',
        },
        success: {
          DEFAULT: '#16A34A',
          subtle: '#F0FDF4',
          border: '#BBF7D0',
        },
      },
      fontFamily: {
        sans: ['Instrument Sans', 'Space Grotesk', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
        signature: ['Caveat', 'cursive', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.25s ease-out forwards',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.05)',
        'card': '0 2px 8px -2px rgba(15, 23, 42, 0.06), 0 1px 4px -1px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 8px 20px -4px rgba(14, 165, 233, 0.12), 0 4px 10px -2px rgba(15, 23, 42, 0.05)',
        'sky-glow': '0 0 16px -2px rgba(14, 165, 233, 0.25)',
      },
    },
  },
  plugins: [],
}
