import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://softcompany.online",
  base: "/portafoliojf",
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react(), sitemap()],
  experimental: {
    fonts: [
      {
        provider: fontProviders.google(),
        name: "Archivo",
        cssVariable: "--font-body",
        weights: ["100 900"],
        styles: ["normal", "italic"],
      },
      {
        provider: fontProviders.google(),
        name: "Anton",
        cssVariable: "--font-heading",
        weights: [400],
        styles: ["normal"],
      },
    ],
  },
});
