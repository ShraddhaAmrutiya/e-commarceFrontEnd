/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        poppins: ["Poppins", "sans-serif"],
        script: ["Great Vibes", "cursive"],
        inter: ["Poppins", "sans-serif"],
        lato: ["Poppins", "sans-serif"],
        lora: ["Playfair Display", "serif"],
      },
      colors: {
        brand: {
          bg: "var(--bg)",
          surface: "var(--surface)",
          surfaceSolid: "var(--surface-solid)",
          primary: "var(--primary)",
          primarySoft: "var(--primary-soft)",
          accent: "var(--accent)",
          accentSoft: "var(--accent-soft)",
          text: "var(--text)",
          muted: "var(--muted)",
          border: "var(--border)",
        },
        // keep legacy keys mapped to new palette so existing classes don't break harshly
        resin: {
          50: '#f0fbfa',
          100: '#d9f3f0',
          200: '#b3e7e2',
          300: '#7fd4cc',
          400: '#4fbdb3',
          500: '#2BB5AA',
          600: '#1a8f87',
          700: '#15736d',
          800: '#135c58',
          900: '#0F5B57',
        },
        gold: {
          50: '#fbf7ee',
          100: '#f5ecd6',
          200: '#ead7a8',
          300: '#e3c275',
          400: '#d6b45f',
          500: '#C9A24B',
          600: '#b08a3a',
          700: '#8f6d2f',
          800: '#75592a',
          900: '#604a24',
        },
        pearl: {
          50: '#fefefe',
          100: '#fdfdfd',
          200: '#fafafa',
          300: '#f7f7f7',
          400: '#f0f0f0',
          500: '#e8e8e8',
          600: '#d1d1d1',
          700: '#b3b3b3',
          800: '#8a8a8a',
          900: '#6b6b6b',
        },
        ocean: {
          50: '#f0fbfa',
          100: '#d9f3f0',
          200: '#b3e7e2',
          300: '#7fd4cc',
          400: '#4fbdb3',
          500: '#2BB5AA',
          600: '#1a8f87',
          700: '#15736d',
          800: '#135c58',
          900: '#0F5B57',
        }
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'float-slow': 'floatSlow 14s ease-in-out infinite',
        'shimmer': 'shimmer 2.4s linear infinite',
        'fadeInUp': 'fadeInUp 0.8s ease-out',
        'blob': 'blob 18s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(2deg)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -20px) scale(1.05)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.96)' },
        },
      },
      backgroundImage: {
        'resin-gradient': 'linear-gradient(135deg, #0F5B57 0%, #2BB5AA 45%, #C9A24B 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C9A24B 0%, #E3C275 50%, #C9A24B 100%)',
        'teal-gold': 'linear-gradient(135deg, #0F5B57 0%, #C9A24B 100%)',
        'marble': "radial-gradient(ellipse at 20% 20%, rgba(43,181,170,0.10) 0%, transparent 50%), radial-gradient(ellipse at 80% 10%, rgba(201,162,75,0.12) 0%, transparent 45%), radial-gradient(ellipse at 70% 80%, rgba(15,91,87,0.08) 0%, transparent 50%)",
      },
      boxShadow: {
        'glass': '0 10px 40px rgba(16, 35, 33, 0.08)',
        'glass-hover': '0 20px 60px rgba(16, 35, 33, 0.14)',
        'gold': '0 10px 30px rgba(201, 162, 75, 0.25)',
      },
      borderRadius: {
        '3xl': '24px',
      }
    },
  },
  plugins: [],
};
