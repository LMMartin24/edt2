import { fileURLToPath } from 'url'

export default defineNuxtConfig({
  // 1. Déclarer le module Tailwind
  modules: ['@nuxtjs/tailwindcss'],

  // 2. Fixer la date de compatibilité demandée par Nitro dans tes logs
  compatibilityDate: '2026-05-20',

  // 3. Autoriser Vite à remonter à la racine du monorepo pour chercher le node_modules global
  vite: {
    server: {
      fs: {
        allow: [
          // Autorise le dossier apps/front
          '.',
          // Autorise le dossier racine de manière compatible ESM
          fileURLToPath(new URL('../../', import.meta.url))
        ]
      }
    }
  },

  // 4. Configurer Tailwind pour qu'il scanne nos sous-dossiers de features
  tailwindcss: {
    config: {
      content: [
        './features/**/*.{vue,js,ts}',
        './components/**/*.{vue,js,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './plugins/**/*.{js,ts}',
        './app.vue'
      ]
    }
  },

  devtools: { enabled: true }
})