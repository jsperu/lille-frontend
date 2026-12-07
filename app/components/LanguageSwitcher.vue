<script setup lang="ts">
const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const availableLocales = computed(() =>
  locales.value.filter((l): l is { code: string, name?: string } =>
    typeof l === 'object' && l.code !== locale.value
  )
)

function switchLabel(loc: { code: string, name?: string }) {
  return t('nav.switchLocale', { locale: loc.name || loc.code.toUpperCase() })
}
</script>

<template>
  <NuxtLink
    v-for="loc in availableLocales"
    :key="loc.code"
    :to="switchLocalePath(loc.code)"
    class="lang-switch"
    :aria-label="switchLabel(loc)"
  >
    {{ loc.code.toUpperCase() }}
  </NuxtLink>
</template>

<style scoped>
.lang-switch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.25rem;
  padding: 0.35rem 0.6rem;
  font-family: var(--font-display);
  font-size: var(--text-small);
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--color-text);
  text-decoration: none;
  border-radius: var(--radius-full);
  transition: color var(--duration-fast) var(--ease-smooth),
    background-color var(--duration-fast) var(--ease-smooth);
}

.lang-switch:hover {
  color: var(--color-primary);
  background-color: var(--color-surface);
}

.lang-switch:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
</style>
