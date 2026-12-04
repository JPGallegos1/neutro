import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

const site = "https://neutro.solutions";

const slashlessPaths = [
  "/cookies",
  "/privacidad",
  "/terminos",
  "/alerta-estafa",
  "/trabajo",
  "/ia-para-pymes",
  "/consultor-ia",
  "/crear-app-con-ia",
];

const trabajoCasePaths = [
  "/trabajo/conexion-laboral",
  "/trabajo/afectiva",
  "/trabajo/capa-automotores",
  "/trabajo/suplementacion-ciencia",
  "/trabajo/luxurycars",
];

export default defineConfig({
  compressHTML: true,
  site,
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  integrations: [
    react(),
    sitemap({
      filter(page) {
        const pathname = new URL(page).pathname.replace(/\/+$/, "") || "/";
        if (pathname === "/404") {
          return false;
        }
        if (pathname === "/p" || pathname.startsWith("/p/")) {
          return false;
        }
        return true;
      },
      customPages: [...slashlessPaths, ...trabajoCasePaths].map(
        (path) => new URL(path, site).href,
      ),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
