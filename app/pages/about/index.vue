<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <UContainer>
    <div class="py-12">
      <h1 class="text-3xl font-bold">{{ t('about.title') }}</h1>
      <p class="mt-4 text-gray-600 dark:text-gray-400">
        {{ t('about.description') }}
      </p>

      <div class="mt-8">
        <h2 class="text-xl font-semibold mb-4">{{ t('about.team') }}</h2>
        <UCard>
          <NuxtLink :to="localePath('/about/jsperu')" class="block hover:opacity-80 transition-opacity">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                <span class="text-2xl font-bold text-primary-600 dark:text-primary-400">JS</span>
              </div>
              <div>
                <h3 class="font-semibold">JS Péru</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ t('about.jsperu.role') }}</p>
              </div>
            </div>
          </NuxtLink>
        </UCard>
      </div>
    </div>
  </UContainer>
</template>