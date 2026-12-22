import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ['selector', '[data-theme="medicaredark"]'],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        clinical: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
          950: "#042f2e",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.04)",
        elevated: "0 10px 30px -5px rgba(13, 148, 136, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.05)",
        glass: "0 8px 32px 0 rgba(13, 148, 136, 0.06)",
        "glass-dark": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        medicare: {
          primary: '#0d9488',
          'primary-focus': '#0f766e',
          'primary-content': '#ffffff',
          secondary: '#0284c7',
          accent: '#059669',
          neutral: '#0f172a',
          'base-100': '#ffffff',
          'base-200': '#f8fafc',
          'base-300': '#e2e8f0',
          'base-content': '#0f172a',
          info: '#0284c7',
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
        },
        medicaredark: {
          primary: '#14b8a6',
          'primary-focus': '#0d9488',
          'primary-content': '#ffffff',
          secondary: '#38bdf8',
          accent: '#34d399',
          neutral: '#94a3b8',
          'base-100': '#090d16',
          'base-200': '#0f172a',
          'base-300': '#1e293b',
          'base-content': '#f8fafc',
          info: '#38bdf8',
          success: '#34d399',
          warning: '#fbbf24',
          error: '#f87171',
        },
      },
    ],
  },
};
export default config;
