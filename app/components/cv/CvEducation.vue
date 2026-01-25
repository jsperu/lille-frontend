<script setup lang="ts">
interface Education {
  institution: string
  url?: string
  area?: string
  studyType?: string
  startDate?: string
  endDate?: string
  score?: string
  courses?: string[]
}

defineProps<{
  education: Education[]
}>()

const { formatDateRange } = useDateFormat()
</script>

<template>
  <section class="cv-section mb-8 print:mb-4">
    <h2 class="cv-section-title title-sm font-accent not-italic flex items-center gap-2 mb-5 print:text-base print:mb-2">
      <UIcon name="i-lucide-graduation-cap" class="w-5 h-5 text-primary print:w-4 print:h-4" />
      Formation
    </h2>

    <div class="space-y-4 print:space-y-2">
      <article v-for="(edu, index) in education" :key="index">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="font-display font-medium body-sm print:text-xs">
              {{ edu.studyType }}
              <span v-if="edu.area" class="text-muted">
                {{ edu.area }}
              </span>
            </h3>
            <p class="body-xs text-muted print:text-[10px]">
              {{ edu.institution }}
            </p>
          </div>
          <time v-if="edu.startDate" class="body-xs text-muted whitespace-nowrap print:text-[10px]">
            {{ edu.endDate ? formatDateRange(edu.startDate, edu.endDate) : edu.startDate }}
          </time>
        </div>
      </article>
    </div>
  </section>
</template>
