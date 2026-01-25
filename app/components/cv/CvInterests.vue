<script setup lang="ts">
interface Interest {
  name: string
  keywords?: string[]
}

defineProps<{
  interests: Interest[]
}>()
</script>

<template>
  <section class="cv-section mb-8 print:mb-4">
    <h2 class="cv-section-title title-sm font-accent not-italic flex items-center gap-2 mb-5 print:text-base print:mb-2">
      <UIcon name="i-lucide-heart" class="w-5 h-5 text-primary print:w-4 print:h-4" />
      Centres d'intérêt
    </h2>

    <div class="space-y-4 print:space-y-2">
      <div v-for="interest in interests" :key="interest.name">
        <h3 class="font-display font-medium body-sm print:text-xs">{{ interest.name }}</h3>
        <p v-if="interest.keywords?.length" class="body-xs text-muted mt-1 print:text-[10px]">
          {{ interest.keywords.join(', ') }}
        </p>
      </div>
    </div>
  </section>
</template>
