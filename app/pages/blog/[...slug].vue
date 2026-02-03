<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData('page-' + route.path, () => {
  return queryCollection('content').path(route.path).first()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

// Extraire le slug de l'article depuis le path
const articleSlug = computed(() => {
  const pathParts = route.path.split('/').filter(Boolean)
  return pathParts[pathParts.length - 1] || ''
})

const { resolveImagePath, getAbsoluteImageUrl } = useBlogImage()

// Résoudre le chemin de l'image de couverture
const coverImagePath = computed(() =>
  page.value?.meta?.cover
    ? resolveImagePath(page.value.meta.cover, articleSlug.value)
    : ''
)

const coverImageAbsolute = computed(() =>
  page.value?.meta?.cover
    ? getAbsoluteImageUrl(page.value.meta.cover, articleSlug.value)
    : 'https://lille-frontend.dev/og-image.png'
)

// SEO dynamique basé sur le contenu de l'article
useSeoMeta({
  title: () => page.value?.title ? `${page.value.title} | lille-frontend.dev` : 'Blog | lille-frontend.dev',
  description: () => page.value?.description || '',
  ogTitle: () => page.value?.title || 'Blog',
  ogDescription: () => page.value?.description || '',
  ogType: 'article',
  ogImage: () => coverImageAbsolute.value,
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
  <div class="py-12">
    <!-- Image de couverture - pleine largeur -->
    <img
      v-if="coverImagePath"
      :src="coverImagePath"
      :alt="page.title"
      class="w-full mb-12 object-cover aspect-[3/1]"
      loading="lazy"
    />

    <UContainer>
      <article class="max-w-2xl mx-auto">
        <div class="prose dark:prose-invert max-w-none px-6">
          <h1>{{ page.title }}</h1>
          <ContentRenderer v-if="page" :value="page" />
        </div>
      </article>
    </UContainer>
  </div>
</template>
