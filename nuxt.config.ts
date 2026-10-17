export default defineNuxtConfig({
  site: {
    url: 'https://lille-frontend.dev',
    name: 'lille-frontend.dev',
  },
  runtimeConfig: {
    public: {
      siteUrl: 'https://lille-frontend.dev',
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'fr',
      },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
      meta: [
        { name: 'author', content: 'Jean-Sébastien Peru' },
        { name: 'theme-color', content: '#0D0D0D' },
        // Open Graph
        { property: 'og:site_name', content: 'lille-frontend.dev' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'fr_FR' },
        { property: 'og:locale:alternate', content: 'en_US' },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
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
    '@nuxtjs/seo',
  ],

  // Content configuration - use native Node.js SQLite connector (Node 22+)
  // Fixes better-sqlite3 binary compatibility issues on Vercel
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
  },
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
      // Réduit de 5 à 2 weights : CSS font-weight synthesis couvre 500/600
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [400, 700], preload: true },
      // Accent - serif élégant pour italiques (1 seul weight nécessaire)
      { name: 'Playfair Display', provider: 'google', weights: [400], styles: ['italic'] },
      // Mono - code (1 seul weight, non-critique)
      { name: 'Fira Code', provider: 'google', weights: [400], display: 'optional' },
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

  // SEO Configuration
  sitemap: {
    exclude: ['/lab', '/lab/**'],
    xslColumns: [
      { label: 'URL', width: '65%' },
      { label: 'Last Modified', select: 'sitemap:lastmod', width: '25%' },
    ],
  },

  robots: {
    disallow: ['/lab', '/lab/'],
  },

  schemaOrg: {
    identity: {
      type: 'LocalBusiness',
      name: 'lille-frontend.dev — Studio Front-End Créatif',
      url: 'https://lille-frontend.dev',
      logo: 'https://lille-frontend.dev/favicon.svg',
      email: 'contact@lille-frontend.dev',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lille',
        addressRegion: 'Hauts-de-France',
        addressCountry: 'FR',
      },
      areaServed: ['Lille', 'Hauts-de-France', 'France'],
      sameAs: [
        'https://www.linkedin.com/in/jsperu/',
        'https://github.com/jsperu',
        'https://gitlab.com/jsperu',
        'https://3points.app',
      ],
    },
  },

  ogImage: {
    defaults: {
      component: 'Default',
    },
  },

  routeRules: {
    '/blog/**': { ssr: true },
  },

  nitro: {
    preset: 'vercel',
  },
})