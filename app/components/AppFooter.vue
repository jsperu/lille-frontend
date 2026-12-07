<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { t } = useI18n()
const localePath = useLocalePath()

const navItems = computed<NavigationMenuItem[]>(() => [
  { label: t('nav.home'), to: localePath('/') },
  { label: t('nav.about'), to: localePath('/about') },
  { label: t('nav.blog'), to: localePath('/blog') },
  { label: t('nav.contact'), to: localePath('/contact') },
])

const currentYear = new Date().getFullYear()
</script>

<template>
  <UFooter class="print:hidden">
    <template #left>
      <p class="text-sm text-slate-500 dark:text-slate-400">
        © {{ currentYear }} lille-frontend.dev
        <a
          href="https://3points.app"
          target="_blank"
          rel="noopener"
          class="ml-3 underline underline-offset-2 hover:text-slate-700 dark:hover:text-slate-300"
        >3points.app</a>
        <NuxtLink :to="localePath('/mentions-legales')" class="ml-3 underline underline-offset-2 hover:text-slate-700 dark:hover:text-slate-300">
          {{ t('footer.legal') }}
        </NuxtLink>
      </p>
    </template>

    <UNavigationMenu :items="navItems" variant="link" :aria-label="t('nav.footer')" />

    <template #right>
      <UButton
        icon="i-simple-icons-linkedin"
        color="neutral"
        variant="ghost"
        to="https://www.linkedin.com/in/jsperu/"
        target="_blank"
        :aria-label="t('footer.social.linkedin')"
      />
      <UButton
        icon="i-simple-icons-github"
        color="neutral"
        variant="ghost"
        to="https://github.com/jsperu"
        target="_blank"
        :aria-label="t('footer.social.github')"
      />
      <UButton
        icon="i-simple-icons-gitlab"
        color="neutral"
        variant="ghost"
        to="https://gitlab.com/jsperu"
        target="_blank"
        :aria-label="t('footer.social.gitlab')"
      />
    </template>
  </UFooter>
</template>