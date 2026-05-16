import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f0ff',
          100: '#b3d1ff',
          200: '#80b3ff',
          300: '#4d94ff',
          400: '#1a75ff',
          500: '#0056e0',
          600: '#0045b3',
          700: '#003480',
          800: '#00244d',
          900: '#00131a',
        },
        accent: {
          50: '#fce7f7',
          100: '#f5b8e3',
          200: '#ee89cf',
          300: '#e75abb',
          400: '#e02ba7',
          500: '#c7118d',
          600: '#9b0d6e',
          700: '#6f094f',
          800: '#430530',
          900: '#170111',
        },
        success: {
          50: '#e8f9f0',
          100: '#b8eed3',
          200: '#88e3b6',
          300: '#58d899',
          400: '#28cd7c',
          500: '#1faa63',
          600: '#18854d',
          700: '#116037',
          800: '#0a3b21',
          900: '#03160b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
