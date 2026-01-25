<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()

const availableLocales = computed(() =>
  locales.value.filter((l) => typeof l === 'object' && l.code !== locale.value)
)
</script>

<template>
  <UButton
    v-for="loc in availableLocales"
    :key="loc.code"
    variant="ghost"
    color="neutral"
    size="sm"
    @click="setLocale(loc.code)"
  >
    {{ loc.code.toUpperCase() }}
  </UButton>
</template>