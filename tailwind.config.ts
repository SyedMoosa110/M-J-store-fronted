import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "monospace"],
        urdu: ["var(--font-urdu)", "Noto Nastaliq Urdu", "serif"],
        script: ["var(--font-script)", "Caveat", "cursive"],
      },
      colors: {
        graphite: {
          950: "#0F0F10",
          900: "#141415",
          850: "#19191B",
          800: "#232325",
          100: "#ECECEE",
          50: "#F4F4F5",
          25: "#FAFAFA",
        },
        ink: {
          darkPrimary: "#EDEDED",
          darkSecondary: "#A1A1A6",
          darkMuted: "#85858B",
          lightPrimary: "#171717",
          lightSecondary: "#525252",
          lightMuted: "#737373",
        },
        accent: {
          DEFAULT: "#C2410C",
          bright: "#E05A2B",
        },
        semantic: {
          posDark: "#4CC38A",
          posLight: "#16A34A",
          negDark: "#E5484D",
          negLight: "#DC2626",
        },
      },
      transitionTimingFunction: {
        unslop: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(0, 0, 0, 0.05)",
        floating: "0 8px 24px rgba(0, 0, 0, 0.08)",
        darkInset: "inset 0 1px 0 rgba(255, 255, 255, 0.10)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
