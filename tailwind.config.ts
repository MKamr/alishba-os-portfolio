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
        'os-bg': '#060B14',
        'os-surface': '#0D1525',
        'os-teal': '#0FFFD4',
        'os-purple': '#B16FFF',
        'os-text': '#E8F0FF',
        'os-muted': '#6B7EA8',
      },
    },
  },
  plugins: [],
};
export default config;
