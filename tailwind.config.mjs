import typography from "@tailwindcss/typography";
import defaultTheme from "tailwindcss/defaultTheme";
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        serif: ["Inter", ...defaultTheme.fontFamily.serif],
        mono: ["Geist Mono", ...defaultTheme.fontFamily.mono],
      },
      typography: {
        DEFAULT: {
          css: {
            fontSize: "1.25rem", // 20px
            lineHeight: "1.8",
            maxWidth: "750px",
            fontFamily: "Inter, Arial, sans-serif",
            h1: {
              fontFamily: "Inter, Arial, sans-serif",
              fontSize: "3.75rem", // 60px (3x основного текста)
              lineHeight: "1.2",
              fontWeight: "600",
            },
            h2: {
              fontFamily: "Inter, Arial, sans-serif",
              fontSize: "2.5rem", // 40px (2x основного текста)
              lineHeight: "1.3",
              fontWeight: "600",
            },
            h3: {
              fontFamily: "Inter, Arial, sans-serif",
              fontSize: "1.75rem",
              lineHeight: "1.4",
              fontWeight: "600",
            },
            h4: {
              fontFamily: "Inter, Arial, sans-serif",
              fontSize: "1.5rem",
              lineHeight: "1.4",
              fontWeight: "600",
            },
            p: {
              marginTop: "1.5em",
              marginBottom: "1.5em",
            },
            a: {
              fontFamily: "Inter, Arial, sans-serif",
            },
            blockquote: {
              fontFamily: "Inter, Arial, sans-serif",
              fontStyle: "italic",
            },
            li: {
              marginTop: "0.5em",
              marginBottom: "0.5em",
            },
          },
        },
      },
    },
  },
  plugins: [typography],
};
