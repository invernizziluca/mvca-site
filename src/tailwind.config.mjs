import containerQueries from '@tailwindcss/container-queries';
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { heading: ['Roboto', 'sans-serif'], paragraph: ['Roboto', 'sans-serif'] },
      colors: {
        primary: '#001949', secondary: '#F4F8FD', accent: '#4693EB', background: '#FFFFFF', foreground: '#001949',
        link: '#4693EB', muted: '#EEF4FA', 'muted-foreground': '#61728C', border: '#DCE8F4',
        'primary-foreground': '#FFFFFF', 'secondary-foreground': '#001949', 'accent-foreground': '#FFFFFF', card: '#FFFFFF', 'card-foreground': '#001949',
      },
    },
  },
  future: { hoverOnlyWhenSupported: true },
  plugins: [containerQueries, typography],
};
