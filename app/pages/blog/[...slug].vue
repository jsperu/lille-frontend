<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData('page-' + route.path, () => {
  return queryCollection('content').path(route.path).first()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

// SEO dynamique basé sur le contenu de l'article
useSeoMeta({
  title: () => page.value?.title ? `${page.value.title} | lille-frontend.dev` : 'Blog | lille-frontend.dev',
  description: () => page.value?.description || '',
  ogTitle: () => page.value?.title || 'Blog',
  ogDescription: () => page.value?.description || '',
  ogType: 'article',
  ogImage: 'https://lille-frontend.dev/og-image.png',
  twitterTitle: () => page.value?.title || 'Blog',
  twitterDescription: () => page.value?.description || '',
})

// Schema.org structured data for BlogPosting
useSchemaOrg([
  defineArticle({
    '@type': 'BlogPosting',
    headline: () => page.value?.title || '',
    description: () => page.value?.description || '',
    datePublished: () => page.value?.date || new Date().toISOString(),
    author: {
      '@type': 'Person',
      name: 'Jean-Sébastien Peru',
      url: 'https://lille-frontend.dev/about/jsperu',
    },
  }),
])
</script>

<template>
  <UContainer>
    <article class="py-12 prose dark:prose-invert max-w-none">
      <h1>{{ page.title }}</h1>
      <ContentRenderer v-if="page" :value="page" />
    </article>
  </UContainer>
</template>
