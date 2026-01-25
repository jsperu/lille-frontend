<script setup lang="ts">
interface Skill {
  name: string
  level?: string
  keywords?: string[]
}

defineProps<{
  skills: Skill[]
}>()
</script>

<template>
  <section class="cv-section mb-8 print:mb-4">
    <h2 class="cv-section-title title-sm font-accent not-italic flex items-center gap-2 mb-5 print:text-base print:mb-2">
      <UIcon name="i-lucide-wrench" class="w-5 h-5 text-primary print:w-4 print:h-4" />
      Compétences
    </h2>

    <div class="space-y-5 print:space-y-2">
      <div v-for="skill in skills" :key="skill.name">
        <div class="flex items-center justify-between mb-2">
          <h3 class="font-display font-semibold body-sm print:text-xs">{{ skill.name }}</h3>
          <span v-if="skill.level" class="body-xs text-muted print:text-[10px]">
            {{ skill.level }}
          </span>
        </div>
        <div v-if="skill.keywords?.length" class="flex flex-wrap gap-1.5">
          <span
            v-for="keyword in skill.keywords"
            :key="keyword"
            class="badge print:border print:border-slate-300 print:bg-transparent"
          >
            {{ keyword }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
