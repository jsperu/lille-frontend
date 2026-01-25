<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { t } = useI18n()
const localePath = useLocalePath()

const navItems = computed<NavigationMenuItem[]>(() => [
  { label: t('nav.home'), to: localePath('/') },
  { label: t('nav.about'), to: localePath('/about/jsperu') }, // TODO: pointer vers /about quand la page sera prête
  // { label: t('nav.blog'), to: localePath('/blog') }, // TODO: réactiver quand il y aura du contenu
  { label: t('nav.contact'), to: localePath('/contact') },
])

const currentYear = new Date().getFullYear()
</script>

<template>
  <UFooter class="print:hidden">
    <template #left>
      <p class="text-sm text-slate-500 dark:text-slate-400">
        © {{ currentYear }} lille-frontend.dev
      </p>
    </template>

    <UNavigationMenu :items="navItems" variant="link" />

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