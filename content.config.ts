import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: 'blog/**',
    }),
    resume: defineCollection({
      type: 'data',
      source: 'resume/*.json',
    }),
  },
})
