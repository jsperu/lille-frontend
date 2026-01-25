export default defineNuxtConfig({
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },
  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@nuxt/ui',
    '@nuxtjs/i18n',
  ],
  devtools: { enabled: true },
  ui: {
    theme: {
      colors: ['primary', 'secondary', 'tertiary', 'success', 'warning', 'error', 'info'],
    },
  },
  css: ['~/assets/css/main.css'],
  fonts: {
    families: [
      // Display & Body - géométrique, moderne
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [400, 500, 600, 700, 800] },
      // Accent - serif élégant pour italiques
      { name: 'Playfair Display', provider: 'google', weights: [400, 500, 600], styles: ['italic'] },
      // Mono - code
      { name: 'Fira Code', provider: 'google', weights: [400, 500] },
    ],
  },
  i18n: {
    locales: [
      { code: 'fr', name: 'Français', language: 'fr-FR', file: 'fr.json' },
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
    ],
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    langDir: 'locales',
  },
})