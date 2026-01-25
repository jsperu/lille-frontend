<script setup lang="ts">
interface Certificate {
  name: string
  date?: string
  issuer?: string
  url?: string
}

defineProps<{
  certificates: Certificate[]
}>()
</script>

<template>
  <section class="cv-section mb-8 print:mb-4">
    <h2 class="cv-section-title title-sm font-accent not-italic flex items-center gap-2 mb-5 print:text-base print:mb-2">
      <UIcon name="i-lucide-award" class="w-5 h-5 text-primary print:w-4 print:h-4" />
      Certifications
    </h2>

    <ul class="space-y-4 print:space-y-2">
      <li v-for="cert in certificates" :key="cert.name">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="font-display font-medium body-sm print:text-xs">{{ cert.name }}</h3>
            <p v-if="cert.issuer" class="body-xs text-muted print:text-[10px]">
              {{ cert.issuer }}
            </p>
          </div>
          <time v-if="cert.date" class="body-xs text-muted whitespace-nowrap print:text-[10px]">
            {{ cert.date }}
          </time>
        </div>
      </li>
    </ul>
  </section>
</template>
