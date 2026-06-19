// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://benxutech.com",
  // Output to docs/ so GitHub Pages can serve from the docs folder.
  outDir: "./docs",
  vite: {
    plugins: [tailwindcss()],
  },
});
