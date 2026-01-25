<script setup lang="ts">
interface WorkItem {
  name: string
  location?: string
  position: string
  url?: string
  startDate: string
  endDate?: string
  summary?: string
  highlights?: string[]
}

defineProps<{
  work: WorkItem[]
}>()

const { formatDateRange } = useDateFormat()
</script>

<template>
  <section class="cv-section">
    <h2 class="cv-section-title title-md font-accent not-italic flex items-center gap-3 mb-8 print:text-lg print:mb-4">
      <span class="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 print:hidden">
        <UIcon name="i-lucide-briefcase" class="w-5 h-5 text-primary" />
      </span>
      Expérience
    </h2>

    <div class="space-y-8 print:space-y-4">
      <article
        v-for="(job, index) in work"
        :key="index"
        class="cv-experience-item relative pl-6 border-l-2 border-primary/30 print:border-slate-300 print:pl-3"
      >
        <!-- Dot on timeline -->
        <div class="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-primary print:bg-slate-400" />

        <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <div>
            <h3 class="title-sm print:text-base">
              {{ job.name }}
              <span v-if="job.location" class="font-normal text-muted body-sm">
                — {{ job.location }}
              </span>
            </h3>
            <p class="body text-primary font-medium print:text-gray-700">
              {{ job.position }}
            </p>
          </div>
          <time class="body-sm text-muted whitespace-nowrap print:text-xs">
            {{ formatDateRange(job.startDate, job.endDate) }}
          </time>
        </div>

        <p v-if="job.summary" class="mt-3 text-muted body-sm print:text-xs">
          {{ job.summary }}
        </p>

        <ul v-if="job.highlights?.length" class="mt-3 space-y-1.5 body-sm text-muted print:text-xs">
          <li
            v-for="(highlight, hIndex) in job.highlights"
            :key="hIndex"
            class="flex items-start gap-2"
          >
            <span class="text-primary mt-1">•</span>
            <span>{{ highlight }}</span>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>
