import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}","./lib/**/*.{ts,tsx}"],
  theme: { extend: {
    fontFamily: { sans: ["var(--font-sans)","system-ui","sans-serif"], display: ["var(--font-display)","system-ui","sans-serif"] },
    colors: {
      forest: {50:"#f0f7f2",100:"#dcefe2",200:"#b9dfc5",300:"#8cc7a2",400:"#5ca87c",500:"#388a5c",600:"#276e48",700:"#1f583b",800:"#1b4731",900:"#163a29",950:"#0c2118"},
      ember: {DEFAULT:"#f26a21",600:"#e05a12",700:"#c24a0d"},
      cream: "#faf8f3",
      border: "#e5e0d5",
    },
    boxShadow: { soft:"0 10px 40px -12px rgba(22,58,41,.18)", card:"0 2px 12px rgba(22,58,41,.08)" },
    borderRadius: { xl:"1rem" },
  }},
  plugins: [],
};
export default config;
