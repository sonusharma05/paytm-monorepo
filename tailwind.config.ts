import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "../../packages/ui/**/*.{ts,tsx}", // if monorepo
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;