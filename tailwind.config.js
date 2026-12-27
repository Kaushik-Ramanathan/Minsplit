export default {
  content: ['./index.html', './*.tsx', './components/*.tsx'],
  safelist: ['group-hover/hero-title:translate-x-12', 'group-hover/hero-title:text-card-lime',
    'group-hover/fracture-title:translate-x-12', 'group-hover/fracture-title:text-card-lime'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      colors: {
        'modern-black': '#000000',
        'modern-white': '#FFFFFF',
        'card-pink': '#f1b7d5',
        'card-lime': '#ccf381',
        'card-orange': '#ffbc00',
        'card-white': '#ffffff',
      },
      borderRadius: {
        'modern': '2.5rem',
      }
    }
  }
};
