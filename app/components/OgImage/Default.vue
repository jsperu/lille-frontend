<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  description?: string
}>(), {
  title: 'Studio Front-End Créatif',
  description: 'Développement frontend freelance · Lille',
})
</script>

<template>
  <div
    style="display: flex; flex-direction: column; width: 1200px; height: 630px; background: #0D0D0D; font-family: sans-serif; overflow: hidden; position: relative;"
  >
    <!-- Cercles décoratifs (bas droite) -->
    <div style="position: absolute; right: -80px; bottom: -80px; width: 380px; height: 380px; border-radius: 50%; border: 1px solid rgba(6, 182, 212, 0.1);" />
    <div style="position: absolute; right: 30px; bottom: 30px; width: 220px; height: 220px; border-radius: 50%; border: 1px solid rgba(6, 182, 212, 0.07);" />

    <!-- Accent vertical gauche -->
    <div style="position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: #06B6D4;" />

    <!-- Contenu -->
    <div style="display: flex; flex-direction: column; height: 100%; padding: 60px 80px 56px 92px; justify-content: space-between; position: relative;">

      <!-- Site name -->
      <div style="display: flex; align-items: center; gap: 10px;">
        <div style="width: 6px; height: 6px; border-radius: 50%; background: #06B6D4;" />
        <span style="font-size: 15px; font-weight: 600; color: #6B7280; letter-spacing: 0.1em; text-transform: uppercase;">
          lille-frontend.dev
        </span>
      </div>

      <!-- Titre + description -->
      <div style="display: flex; flex-direction: column; gap: 18px; max-width: 820px;">
        <div style="font-size: 58px; font-weight: 800; color: #F9FAFB; line-height: 1.1; letter-spacing: -0.025em;">
          {{ title }}
        </div>
        <div style="font-size: 21px; color: #9CA3AF; line-height: 1.5; max-width: 620px;">
          {{ description }}
        </div>
      </div>

      <!-- Footer -->
      <div style="display: flex; align-items: center; gap: 12px;">
        <div style="width: 28px; height: 2px; background: #06B6D4;" />
        <span style="font-size: 14px; color: #4B5563; font-weight: 500; letter-spacing: 0.05em;">
          Studio Front-End · Lille, France
        </span>
      </div>
    </div>
  </div>
</template>
