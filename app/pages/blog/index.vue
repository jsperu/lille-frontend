<script setup lang="ts">
const { t, locale } = useI18n()

// SEO
useSeoMeta({
  title: () => t('seo.blog.title'),
  description: () => t('seo.blog.description'),
  ogTitle: () => t('seo.blog.title'),
  ogDescription: () => t('seo.blog.description'),
  twitterTitle: () => t('seo.blog.title'),
  twitterDescription: () => t('seo.blog.description'),
})

defineOgImage({
  title: t('blog.title'),
  description: t('blog.description'),
})

// Schema.org structured data
useSchemaOrg([
  defineWebPage({
    '@type': 'CollectionPage',
    name: () => t('seo.blog.title'),
    description: () => t('seo.blog.description'),
  }),
])

const { data: articles } = await useAsyncData('blog-list', () => {
  return queryCollection('content')
    .where('path', 'LIKE', '/blog/%')
    .order('date', 'DESC')
    .all()
})

const { resolveImagePath } = useBlogImage()

const formatDate = (dateStr: string | Date) => {
  if (!dateStr) return ''
  return new Intl.DateTimeFormat(locale.value, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(dateStr))
}

// Helper pour extraire le slug de l'article depuis le path
const getArticleSlug = (path: string) => {
  const parts = path.split('/').filter(Boolean)
  return parts[parts.length - 1] || ''
}

// Helper pour résoudre le chemin de l'image de couverture
const getCoverImagePath = (article: { path: string; cover?: string }) => {
  if (!article.cover) return ''
  return resolveImagePath(article.cover, getArticleSlug(article.path))
}
</script>

<template>
  <div class="bg-dots-subtle">
    <UContainer>
    <div class="py-12">
      <h1 class="text-3xl font-bold">{{ t('blog.title') }}</h1>
      <p class="mt-4 text-gray-600 dark:text-gray-400">
        {{ t('blog.description') }}
      </p>
      <div class="mt-8 grid gap-6">
        <UCard v-for="article in articles" :key="article.path" class="overflow-hidden">
          <NuxtLink :to="article.path" class="block hover:opacity-90 transition-opacity">
            <!-- Image de couverture -->
            <img
              v-if="getCoverImagePath(article)"
              :src="getCoverImagePath(article)"
              :alt="article.title"
              class="w-full object-cover rounded-t-lg aspect-[4/1] max-h-24"
            >
            <div class="p-4">
              <h2 class="text-xl font-semibold">{{ article.title }}</h2>
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-xs text-gray-500 dark:text-gray-400">
                <time v-if="article.date" :datetime="String(article.date)">{{ formatDate(article.date) }}</time>
                <span v-if="article.date" aria-hidden="true">·</span>
                <span>{{ t('blog.by') }} {{ article.author || 'Jean-Sébastien Peru' }}</span>
                <template v-if="article.tags?.length">
                  <span aria-hidden="true">·</span>
                  <div class="flex flex-wrap gap-1">
                    <UBadge v-for="tag in article.tags" :key="tag" variant="soft" size="xs">{{ tag }}</UBadge>
                  </div>
                </template>
              </div>
              <p v-if="article.description" class="mt-2 text-gray-600 dark:text-gray-400">
                {{ article.description }}
              </p>
            </div>
          </NuxtLink>
        </UCard>
        <p v-if="!articles?.length" class="text-gray-500">
          {{ t('blog.empty') }}
        </p>
      </div>
    </div>
    </UContainer>
  </div>
</template>