import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'h1': ['var(--h1-size)', { lineHeight: '1.1', fontWeight: '800' }],
        'h2': ['var(--h2-size)', { lineHeight: '1.2', fontWeight: '700' }],
        'h3': ['var(--h3-size)', { lineHeight: '1.3', fontWeight: '600' }],
        'lead': ['var(--lead-size)', { lineHeight: '1.5', fontWeight: '400' }],
        'body': ['var(--body-size)', { lineHeight: '1.6', fontWeight: '400' }],
      },
      spacing: {
        '1': 'var(--space-1)',
        '2': 'var(--space-2)', 
        '3': 'var(--space-3)',
        '4': 'var(--space-4)',
        '5': 'var(--space-5)',
        '6': 'var(--space-6)',
        '7': 'var(--space-7)',
        '8': 'var(--space-8)',
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        wumi: {
          primary: "hsl(var(--color-primary))",
          secondary: "hsl(var(--color-secondary))",
          accent: "hsl(var(--color-accent))",
        },
        neutral: {
          900: "hsl(var(--neutral-900))",
          700: "hsl(var(--neutral-700))",
          500: "hsl(var(--neutral-500))",
          300: "hsl(var(--neutral-300))",
          100: "hsl(var(--neutral-100))",
        },
      },
      backgroundImage: {
        'gradient-hero': 'var(--gradient-hero)',
        'gradient-feature': 'var(--gradient-feature)',
        'gradient-flow': 'var(--gradient-flow)',
      },
      boxShadow: {
        'wumi': 'var(--shadow-1)',
      },
      transitionDuration: {
        'fast': 'var(--motion-fast)',
        'medium': 'var(--motion-medium)',
        'slow': 'var(--motion-slow)',
      },
      transitionTimingFunction: {
        'wumi': 'var(--easing)',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
