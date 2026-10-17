import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: 'blog/**',
      schema: z.object({
        date: z.string().optional(),
        updatedAt: z.string().optional(),
        author: z.string().optional(),
        tags: z.array(z.string()).optional(),
        cover: z.string().optional(),
      }),
    }),
    resume: defineCollection({
      type: 'data',
      source: 'resume/*.json',
    }),
  },
})
