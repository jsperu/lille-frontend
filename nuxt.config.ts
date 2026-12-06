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
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
      meta: [
        { name: 'author', content: 'Jean-Sébastien Peru' },
        { name: 'theme-color', content: '#0D0D0D' },
        // Open Graph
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
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@nuxt/ui',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
  ],

  // Nuxt Content indexes Markdown in SQLite. Use Node 22+ built-in
  // node:sqlite so we do not need the optional better-sqlite3 native addon.
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
  },
  devtools: { enabled: process.env.NODE_ENV !== 'production' },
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
    zeroRuntime: true,
    exclude: ['/lab', '/lab/**', '/en/lab', '/en/lab/**'],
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

  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'X-Frame-Options': 'DENY',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      },
    },
    // Public pages — SSG prerendered (FR default + EN prefix)
    '/': { prerender: true },
    '/about': { prerender: true },
    '/about/jsperu': { prerender: true },
    '/contact': { prerender: true },
    '/mentions-legales': { prerender: true },
    '/blog': {
      prerender: true,
      headers: { 'Cache-Control': 'public, max-age=0, must-revalidate' },
    },
    '/blog/*': {
      prerender: true,
      headers: { 'Cache-Control': 'public, max-age=0, must-revalidate' },
    },
    '/en': { prerender: true },
    '/en/about': { prerender: true },
    '/en/about/jsperu': { prerender: true },
    '/en/contact': { prerender: true },
    '/en/mentions-legales': { prerender: true },
    '/en/blog': { prerender: true },
    // Do not prerender dev-only lab routes or unlocalized /en/blog/* articles
    '/lab/**': { prerender: false },
    '/en/lab/**': { prerender: false },
    '/en/blog/*': { prerender: false },
    // Static media assets — long-term immutable browser cache
    '/logos/**': {
      headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
    },
    '/blog/**': {
      headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },
})