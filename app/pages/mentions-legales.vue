<script setup lang="ts">
useSeoMeta({
  title: 'Mentions légales | lille-frontend.dev',
  description: 'Mentions légales du site lille-frontend.dev — éditeur, hébergement, propriété intellectuelle, données personnelles.',
})

// TODO: passer à true dès que statut juridique et SIRET sont connus
const legalStructureReady = false
</script>

<template>
  <UContainer class="py-16 max-w-2xl">
    <h1 class="text-3xl font-bold mb-10">
      Mentions légales
    </h1>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        Éditeur du site
      </h2>
      <ul class="text-sm text-slate-600 dark:text-slate-400 space-y-1">
        <li><strong>Nom :</strong> Jean-Sébastien Peru</li>
        <li v-show="legalStructureReady"><strong>Statut :</strong> [STATUT_JURIDIQUE]</li>
        <li v-show="legalStructureReady"><strong>SIRET :</strong> [SIRET]</li>
        <li><strong>Adresse :</strong> 64 rue de Wazemmes, 59000 Lille, France</li>
        <li><strong>Email :</strong> <a href="mailto:contact@lille-frontend.dev" class="underline">contact@lille-frontend.dev</a></li>
      </ul>
    </section>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        Directeur de la publication
      </h2>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        Jean-Sébastien Peru
      </p>
    </section>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        Hébergement
      </h2>
      <ul class="text-sm text-slate-600 dark:text-slate-400 space-y-1">
        <li><strong>Prestataire :</strong> Vercel Inc.</li>
        <li><strong>Adresse :</strong> 340 Pine Street, Suite 900, San Francisco, CA 94104, États-Unis</li>
        <li><strong>Site :</strong> <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" class="underline">vercel.com</a></li>
      </ul>
    </section>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        Propriété intellectuelle
      </h2>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        L'ensemble du contenu de ce site (textes, images, code) est protégé par le droit d'auteur.
        Toute reproduction, même partielle, est interdite sans autorisation préalable.
      </p>
    </section>

    <section class="mb-10">
      <h2 class="text-lg font-semibold mb-3">
        Données personnelles
      </h2>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        Ce site ne collecte aucune donnée personnelle via formulaire. Les prises de contact s'effectuent
        par email, sans traitement automatisé. Aucun cookie de traçage n'est utilisé.
      </p>
      <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">
        Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression
        de vos données en contactant <a href="mailto:contact@lille-frontend.dev" class="underline">contact@lille-frontend.dev</a>.
      </p>
    </section>
  </UContainer>
</template>
