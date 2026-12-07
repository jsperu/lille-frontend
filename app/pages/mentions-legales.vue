<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('legal.seo.title'),
  description: () => t('legal.seo.description'),
  ogTitle: () => t('legal.seo.title'),
  ogDescription: () => t('legal.seo.description'),
  ogType: 'website',
  ogImage: 'https://lille-frontend.dev/og-image.png',
  twitterTitle: () => t('legal.seo.title'),
  twitterDescription: () => t('legal.seo.description'),
})

// TODO: passer à true dès que statut juridique et SIRET sont connus
const legalStructureReady = false
</script>

<template>
  <UContainer class="py-16 max-w-2xl">
    <h1 class="text-3xl font-bold mb-10">
      {{ t('legal.title') }}
    </h1>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        {{ t('legal.publisher.title') }}
      </h2>
      <ul class="text-sm text-slate-600 dark:text-slate-400 space-y-1">
        <li><strong>{{ t('legal.publisher.nameLabel') }}</strong> Jean-Sébastien Peru</li>
        <li v-if="legalStructureReady"><strong>{{ t('legal.publisher.statusLabel') }}</strong> [STATUT_JURIDIQUE]</li>
        <li v-if="legalStructureReady"><strong>{{ t('legal.publisher.siretLabel') }}</strong> [SIRET]</li>
        <li><strong>{{ t('legal.publisher.addressLabel') }}</strong> 64 rue de Wazemmes, 59000 Lille, France</li>
        <li>
          <strong>{{ t('legal.publisher.emailLabel') }}</strong>
          <a href="mailto:contact@lille-frontend.dev" class="underline">contact@lille-frontend.dev</a>
        </li>
      </ul>
    </section>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        {{ t('legal.director.title') }}
      </h2>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        Jean-Sébastien Peru
      </p>
    </section>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        {{ t('legal.hosting.title') }}
      </h2>
      <ul class="text-sm text-slate-600 dark:text-slate-400 space-y-1">
        <li><strong>{{ t('legal.hosting.providerLabel') }}</strong> {{ t('legal.hosting.provider') }}</li>
        <li><strong>{{ t('legal.hosting.platformLabel') }}</strong> {{ t('legal.hosting.platform') }}</li>
        <li>
          <strong>{{ t('legal.hosting.siteLabel') }}</strong>
          <a href="https://coolify.io" target="_blank" rel="noopener noreferrer" class="underline">coolify.io</a>
        </li>
      </ul>
    </section>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        {{ t('legal.ip.title') }}
      </h2>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        {{ t('legal.ip.body') }}
      </p>
    </section>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        {{ t('legal.privacy.title') }}
      </h2>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        {{ t('legal.privacy.body') }}
      </p>
      <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">
        <i18n-t keypath="legal.privacy.rights" tag="span">
          <template #email>
            <a href="mailto:contact@lille-frontend.dev" class="underline">contact@lille-frontend.dev</a>
          </template>
        </i18n-t>
      </p>
    </section>
  </UContainer>
</template>
