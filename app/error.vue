<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const { t } = useI18n()
const localePath = useLocalePath()

const is404 = computed(() => props.error?.statusCode === 404)

useSeoMeta({
  title: () => is404.value
    ? `${t('error.notFound.title')} | lille-frontend.dev`
    : `${t('error.error.title')} | lille-frontend.dev`,
  robots: 'noindex, nofollow',
})

const handleError = () => clearError({ redirect: localePath('/') })
</script>

<template>
  <UApp>
    <AppHeader />
    <UMain>
      <div class="section bg-dots-subtle">
        <div class="container max-w-2xl mx-auto text-center">
          <p class="eyebrow mb-6">
            {{ is404 ? '404' : 'Erreur' }}
          </p>
          <h1 class="title-lg mb-6">
            {{ is404 ? t('error.notFound.title') : t('error.error.title') }}
          </h1>
          <p class="body-lg text-muted mb-10">
            {{ is404 ? t('error.notFound.description') : t('error.error.description') }}
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <button class="btn btn-primary" @click="handleError">
              {{ t('error.backHome') }}
            </button>
            <NuxtLink :to="localePath('/contact')" class="btn btn-outline">
              {{ t('error.contact') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </UMain>
    <AppFooter />
  </UApp>
</template>

<style scoped>
.eyebrow {
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-primary, #06b6d4);
}
</style>
