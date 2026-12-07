<script setup lang="ts">
const route = useRoute()
const { t, locale } = useI18n()
const { public: { siteUrl } } = useRuntimeConfig()

const formatDate = (dateStr: string | Date) => {
  if (!dateStr) return ''
  return new Intl.DateTimeFormat(locale.value, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(dateStr))
}

// Content lives under /blog/<slug> only (FR). EN URLs reuse the same articles.
const contentPath = computed(() => {
  const stripped = route.path.replace(/^\/en(?=\/|$)/, '') || '/'
  return stripped.startsWith('/blog') ? stripped : `/blog${stripped === '/' ? '' : stripped}`
})

const { data: page } = await useAsyncData(
  () => `blog-page-${contentPath.value}`,
  () => queryCollection('content').path(contentPath.value).first(),
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

// Extraire le slug de l'article depuis le path
const articleSlug = computed(() => {
  const pathParts = contentPath.value.split('/').filter(Boolean)
  return pathParts[pathParts.length - 1] || ''
})

const { resolveImagePath, getAbsoluteImageUrl } = useBlogImage()

// Résoudre le chemin de l'image de couverture
const coverImagePath = computed(() =>
  page.value?.cover
    ? resolveImagePath(page.value.cover, articleSlug.value)
    : ''
)

const coverImageAbsolute = computed(() =>
  page.value?.cover
    ? getAbsoluteImageUrl(page.value.cover, articleSlug.value)
    : 'https://lille-frontend.dev/og-image.png'
)

// Canonical always points at the FR article (source of truth; EN is a locale mirror).
useHead({
  link: [
    { rel: 'canonical', href: `${siteUrl}${contentPath.value}`, tagPriority: 'critical' },
  ],
})

// SEO dynamique basé sur le contenu de l'article
useSeoMeta({
  title: () => page.value?.title ? `${page.value.title} | lille-frontend.dev` : 'Blog | lille-frontend.dev',
  description: () => page.value?.description || '',
  ogTitle: () => page.value?.title || 'Blog',
  ogDescription: () => page.value?.description || '',
  ogType: 'article',
  ogImage: () => coverImageAbsolute.value,
  articlePublishedTime: () => page.value?.date ? new Date(page.value.date).toISOString() : undefined,
  articleAuthor: 'https://lille-frontend.dev/about/jsperu',
  twitterTitle: () => page.value?.title || 'Blog',
  twitterDescription: () => page.value?.description || '',
})

// Schema.org structured data for BlogPosting
useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: () => t('nav.home'), item: '/' },
      { name: () => t('nav.blog'), item: '/blog' },
      { name: () => page.value?.title || '', item: () => contentPath.value },
    ],
  }),
  defineArticle({
    '@type': 'BlogPosting',
    headline: () => page.value?.title || '',
    description: () => page.value?.description || '',
    datePublished: () => page.value?.date ? new Date(page.value.date).toISOString() : new Date().toISOString(),
    dateModified: () => page.value?.updatedAt ? new Date(page.value.updatedAt).toISOString() : (page.value?.date ? new Date(page.value.date).toISOString() : new Date().toISOString()),
    author: {
      '@type': 'Person',
      name: 'Jean-Sébastien Peru',
      url: 'https://lille-frontend.dev/about/jsperu',
    },
  }),
])
</script>

<template>
  <div class="py-6 bg-dots-subtle">
    <!-- Image de couverture - pleine largeur -->
    <img
      v-if="coverImagePath"
      :src="coverImagePath"
      :alt="page.title"
      width="1200"
      height="240"
      class="w-full mb-6 object-cover aspect-[5/1]"
      loading="eager"
      fetchpriority="high"
      decoding="async"
    >

    <UContainer>
      <article class="max-w-2xl mx-auto">
        <div class="prose dark:prose-invert max-w-none px-6">
          <h1>{{ page.title }}</h1>
          <div class="not-prose flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500 dark:text-gray-400 mt-2 mb-8">
            <time v-if="page.date" :datetime="String(page.date)">{{ formatDate(page.date) }}</time>
            <span v-if="page.date" aria-hidden="true">·</span>
            <span>{{ t('blog.by') }} {{ page.author || 'Jean-Sébastien Peru' }}</span>
            <template v-if="page.tags?.length">
              <span aria-hidden="true">·</span>
              <div class="flex flex-wrap gap-1">
                <UBadge v-for="tag in page.tags" :key="tag" variant="soft" size="sm">{{ tag }}</UBadge>
              </div>
            </template>
          </div>
          <ContentRenderer v-if="page" :value="page" />
        </div>
      </article>
    </UContainer>
  </div>
</template>
