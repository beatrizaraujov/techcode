// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

/**
 * A URL do site vem da própria Vercel no momento do build:
 * VERCEL_PROJECT_PRODUCTION_URL é o domínio estável do projeto
 * (`<projeto>.vercel.app`) e VERCEL_URL é a URL única de cada deploy de
 * preview. Fora da Vercel, cai no localhost. Nada de domínio chumbado —
 * quando você apontar um domínio próprio, a Vercel já passa ele aqui.
 */
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:4321";

// https://astro.build/config
export default defineConfig({
  site,

  integrations: [sitemap()],

  markdown: {
    shikiConfig: {
      // Dois temas; o CSS em global.css escolhe conforme o tema do site.
      themes: { light: "vitesse-light", dark: "vitesse-dark" },
      wrap: true,
    },
  },

  // URLs da versão anterior do site continuam funcionando.
  redirects: {
    "/articles": "/ensaios/a-armadilha-do-atalho",
    "/silencio": "/ensaios/o-que-resta-quando-o-ruido-silencia",
    "/backstage": "/ensaios/o-bastidor-e-o-palco",
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
