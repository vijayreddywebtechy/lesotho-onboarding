/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-bspro)"],
      },
      colors: {
        /* ── Semantic tokens (shadcn core) ── */
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",

        card: "rgb(var(--card) / <alpha-value>)",
        "card-foreground": "rgb(var(--card-foreground) / <alpha-value>)",

        border: "rgb(var(--border) / <alpha-value>)",
        input: "rgb(var(--input) / <alpha-value>)",
        ring: "rgb(var(--ring) / <alpha-value>)",

        /* 🔥 REQUIRED for shadcn */
        primary: {
          DEFAULT: "rgb(var(--primary) / <alpha-value>)",
          foreground: "rgb(var(--primary-foreground) / <alpha-value>)",
        },

        secondary: {
          DEFAULT: "rgb(var(--secondary) / <alpha-value>)",
          foreground: "rgb(var(--secondary-foreground) / <alpha-value>)",
        },

        muted: {
          DEFAULT: "rgb(var(--muted) / <alpha-value>)",
          foreground: "rgb(var(--muted-foreground) / <alpha-value>)",
        },

        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          foreground: "rgb(var(--accent-foreground) / <alpha-value>)",
        },

        /* 🔥 Optional but useful */
        destructive: {
          DEFAULT: "rgb(220 38 38 / <alpha-value>)", // red-600
          foreground: "rgb(255 255 255 / <alpha-value>)",
        },

        sidebar: {
          DEFAULT: "rgb(var(--sidebar) / <alpha-value>)",
          foreground: "rgb(var(--sidebar-foreground) / <alpha-value>)",
          border: "rgb(var(--sidebar-border) / <alpha-value>)",
        },

        /* ── Custom Primary Scale ── */
        "th-primary": {
          DEFAULT: "rgb(var(--th-primary) / <alpha-value>)",
          foreground: "rgb(var(--th-primary-foreground) / <alpha-value>)",
          400: "rgb(var(--th-primary-400) / <alpha-value>)",
          500: "rgb(var(--th-primary-500) / <alpha-value>)",
          600: "rgb(var(--th-primary-600) / <alpha-value>)",
          700: "rgb(var(--th-primary-700) / <alpha-value>)",
          900: "rgb(var(--th-primary-900) / <alpha-value>)",
        },

        /* ── Custom Gray Scale ── */
        "th-gray": {
          100: "rgb(var(--th-gray-100) / <alpha-value>)",
          150: "rgb(var(--th-gray-150) / <alpha-value>)",
          200: "rgb(var(--th-gray-200) / <alpha-value>)",
          500: "rgb(var(--th-gray-500) / <alpha-value>)",
          600: "rgb(var(--th-gray-600) / <alpha-value>)",
          700: "rgb(var(--th-gray-700) / <alpha-value>)",
          800: "rgb(var(--th-gray-800) / <alpha-value>)",
          900: "rgb(var(--th-gray-900) / <alpha-value>)",
          950: "rgb(var(--th-gray-950) / <alpha-value>)",
        },
      },
    },
  },
  plugins: [],
};
