<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData('page-' + route.path, () => {
  return queryCollection('content').path(route.path).first()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
</script>

<template>
  <UContainer>
    <article class="py-12 prose dark:prose-invert max-w-none">
      <h1>{{ page.title }}</h1>
      <ContentRenderer v-if="page" :value="page" />
    </article>
  </UContainer>
</template>
