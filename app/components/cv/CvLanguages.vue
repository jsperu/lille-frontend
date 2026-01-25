<script setup lang="ts">
interface Language {
  language: string
  fluency?: string
}

defineProps<{
  languages: Language[]
}>()
</script>

<template>
  <section class="cv-section mb-8 print:mb-4">
    <h2 class="cv-section-title title-sm font-accent not-italic flex items-center gap-2 mb-5 print:text-base print:mb-2">
      <UIcon name="i-lucide-languages" class="w-5 h-5 text-primary print:w-4 print:h-4" />
      Langues
    </h2>

    <ul class="space-y-3 print:space-y-1">
      <li
        v-for="lang in languages"
        :key="lang.language"
        class="flex items-center justify-between body-sm print:text-xs"
      >
        <span class="font-display font-medium">{{ lang.language }}</span>
        <span class="text-muted body-xs print:text-[10px]">
          {{ lang.fluency }}
        </span>
      </li>
    </ul>
  </section>
</template>
