<script setup lang="ts">
const { t } = useI18n()

// SEO
useSeoMeta({
  title: () => t('seo.blog.title'),
  description: () => t('seo.blog.description'),
  ogTitle: () => t('seo.blog.title'),
  ogDescription: () => t('seo.blog.description'),
  ogImage: 'https://lille-frontend.dev/og-image.png',
  twitterTitle: () => t('seo.blog.title'),
  twitterDescription: () => t('seo.blog.description'),
})

const { data: articles } = await useAsyncData('blog-list', () => {
  return queryCollection('content').where('path', 'LIKE', '/blog/%').all()
})
</script>

<template>
  <UContainer>
    <div class="py-12">
      <h1 class="text-3xl font-bold">{{ t('blog.title') }}</h1>
      <p class="mt-4 text-gray-600 dark:text-gray-400">
        {{ t('blog.description') }}
      </p>
      <div class="mt-8 grid gap-6">
        <UCard v-for="article in articles" :key="article.path">
          <NuxtLink :to="article.path" class="block">
            <h2 class="text-xl font-semibold">{{ article.title }}</h2>
            <p v-if="article.description" class="mt-2 text-gray-600 dark:text-gray-400">
              {{ article.description }}
            </p>
          </NuxtLink>
        </UCard>
        <p v-if="!articles?.length" class="text-gray-500">
          {{ t('blog.empty') }}
        </p>
      </div>
    </div>
  </UContainer>
</template>