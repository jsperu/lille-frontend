<script setup lang="ts">
import * as locales from '@nuxt/ui/locale'

const { locale } = useI18n()
const route = useRoute()
const { public: { siteUrl } } = useRuntimeConfig()

useHead({ htmlAttrs: { lang: locale } })

// hreflang alternates : fr par défaut, /en pour l'anglais
const frPath = computed(() => (route.path.replace(/^\/en(?=\/|$)/, '') || '/'))
const enPath = computed(() => (frPath.value === '/' ? '/en' : `/en${frPath.value}`))
useHead(() => ({
  link: [
    { rel: 'alternate', hreflang: 'fr-FR', href: `${siteUrl}${frPath.value}` },
    { rel: 'alternate', hreflang: 'en-US', href: `${siteUrl}${enPath.value}` },
    { rel: 'alternate', hreflang: 'x-default', href: `${siteUrl}${frPath.value}` },
  ],
}))
</script>

<template>
  <UApp :locale="locales[locale as keyof typeof locales]">
    <NuxtRouteAnnouncer />
    <AppHeader />
    <UMain>
      <NuxtPage />
    </UMain>
    <AppFooter />
  </UApp>
</template>
