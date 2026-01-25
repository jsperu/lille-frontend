<script setup lang="ts">
definePageMeta({
  layout: 'default',
})
</script>

<template>
  <div class="section">
    <div class="container">
      <h1 class="title-lg mb-12">Design System</h1>

      <!-- Design Tokens: Colors -->
      <section class="mb-16">
        <h2 class="title-md mb-8">Couleurs sémantiques</h2>
        <p class="body-sm text-muted mb-6">
          Variables CSS qui s'adaptent automatiquement au thème (light/dark).
        </p>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div class="space-y-2">
            <div
              class="h-20 rounded-lg"
              :style="{ backgroundColor: 'var(--color-primary)' }"
            />
            <p class="body-sm font-medium">Primary</p>
            <code class="body-xs text-muted">--color-primary</code>
          </div>
          <div class="space-y-2">
            <div
              class="h-20 rounded-lg"
              :style="{ backgroundColor: 'var(--color-secondary)' }"
            />
            <p class="body-sm font-medium">Secondary</p>
            <code class="body-xs text-muted">--color-secondary</code>
          </div>
          <div class="space-y-2">
            <div
              class="h-20 rounded-lg border"
              :style="{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }"
            />
            <p class="body-sm font-medium">Surface</p>
            <code class="body-xs text-muted">--color-surface</code>
          </div>
          <div class="space-y-2">
            <div
              class="h-20 rounded-lg"
              :style="{ backgroundColor: 'var(--color-bg)' }"
            />
            <p class="body-sm font-medium">Background</p>
            <code class="body-xs text-muted">--color-bg</code>
          </div>
        </div>

        <h3 class="title-sm mb-4">Textes</h3>
        <div class="space-y-2 mb-8">
          <p class="body" :style="{ color: 'var(--color-text)' }">
            Texte principal <code class="body-xs text-muted ml-2">--color-text</code>
          </p>
          <p class="body text-muted">
            Texte secondaire <code class="body-xs ml-2">--color-text-muted</code>
          </p>
          <p class="body text-primary">
            Texte accent <code class="body-xs text-muted ml-2">--color-primary</code>
          </p>
          <p class="body text-secondary">
            Texte secondary <code class="body-xs text-muted ml-2">--color-secondary</code>
          </p>
        </div>
      </section>

      <!-- Buttons -->
      <section class="mb-16">
        <h2 class="title-md mb-8">Boutons</h2>
        <p class="body-sm text-muted mb-6">
          Classes CSS custom utilisant les variables sémantiques.
        </p>

        <h3 class="title-sm mb-4">Variantes</h3>
        <div class="flex flex-wrap gap-4 mb-8">
          <button class="btn btn-primary">Primary</button>
          <button class="btn btn-secondary">Secondary</button>
          <button class="btn btn-outline">Outline</button>
          <button class="btn btn-ghost">Ghost</button>
        </div>

        <h3 class="title-sm mb-4">Tailles</h3>
        <div class="flex flex-wrap items-center gap-4 mb-8">
          <button class="btn btn-primary btn-sm">Small</button>
          <button class="btn btn-primary">Default</button>
          <button class="btn btn-primary btn-lg">Large</button>
        </div>
      </section>

      <!-- Cards -->
      <section class="mb-16">
        <h2 class="title-md mb-8">Cards</h2>

        <div class="grid md:grid-cols-3 gap-6">
          <div class="card">
            <h3 class="title-sm mb-2">Card Default</h3>
            <p class="body-sm text-muted">Surface color avec padding.</p>
          </div>
          <div class="card card-bordered">
            <h3 class="title-sm mb-2">Card Bordered</h3>
            <p class="body-sm text-muted">Avec bordure.</p>
          </div>
          <div class="card card-hover">
            <h3 class="title-sm mb-2">Card Hover</h3>
            <p class="body-sm text-muted">Effet au survol.</p>
          </div>
        </div>
      </section>

      <!-- Badges -->
      <section class="mb-16">
        <h2 class="title-md mb-8">Badges</h2>

        <div class="flex flex-wrap gap-3">
          <span class="badge">Default</span>
          <span class="badge badge-primary">Primary</span>
          <span class="badge badge-secondary">Secondary</span>
        </div>
      </section>

      <!-- Typography -->
      <section class="mb-16">
        <h2 class="title-md mb-8">Typographie</h2>

        <div class="space-y-6">
          <div>
            <p class="body-xs text-muted mb-2">Display (Plus Jakarta Sans)</p>
            <p class="title-hero">Hero</p>
          </div>
          <div>
            <p class="title-xl">Title XL</p>
          </div>
          <div>
            <p class="title-lg">Title LG</p>
          </div>
          <div>
            <p class="title-md">Title MD</p>
          </div>
          <div>
            <p class="title-sm">Title SM</p>
          </div>

          <hr class="divider">

          <div>
            <p class="body-xs text-muted mb-2">Body (Plus Jakarta Sans)</p>
            <p class="body-lg">Body LG - Lorem ipsum dolor sit amet</p>
            <p class="body">Body - Lorem ipsum dolor sit amet</p>
            <p class="body-sm">Body SM - Lorem ipsum dolor sit amet</p>
            <p class="body-xs">Body XS - Lorem ipsum dolor sit amet</p>
          </div>

          <hr class="divider">

          <div>
            <p class="body-xs text-muted mb-2">Accent (Playfair Display)</p>
            <p class="title-lg">
              Titre avec <span class="accent">accent italique</span>
            </p>
          </div>

          <hr class="divider">

          <div>
            <p class="body-xs text-muted mb-2">Mono (Fira Code)</p>
            <p class="font-mono body bg-surface p-4 rounded-lg">
              const greeting = "Hello, World!";<br>
              console.log(greeting);
            </p>
          </div>
        </div>
      </section>

      <!-- Spacing -->
      <section class="mb-16">
        <h2 class="title-md mb-8">Spacing</h2>
        <p class="body-sm text-muted mb-6">
          Variables CSS pour un espacement cohérent.
        </p>

        <div class="space-y-3">
          <div class="flex items-center gap-4">
            <code class="w-24 body-xs text-muted">--space-xs</code>
            <div class="h-4 bg-primary" :style="{ width: 'var(--space-xs)' }" />
            <span class="body-xs text-muted">0.5rem</span>
          </div>
          <div class="flex items-center gap-4">
            <code class="w-24 body-xs text-muted">--space-sm</code>
            <div class="h-4 bg-primary" :style="{ width: 'var(--space-sm)' }" />
            <span class="body-xs text-muted">1rem</span>
          </div>
          <div class="flex items-center gap-4">
            <code class="w-24 body-xs text-muted">--space-md</code>
            <div class="h-4 bg-primary" :style="{ width: 'var(--space-md)' }" />
            <span class="body-xs text-muted">1.5rem</span>
          </div>
          <div class="flex items-center gap-4">
            <code class="w-24 body-xs text-muted">--space-lg</code>
            <div class="h-4 bg-primary" :style="{ width: 'var(--space-lg)' }" />
            <span class="body-xs text-muted">2rem</span>
          </div>
          <div class="flex items-center gap-4">
            <code class="w-24 body-xs text-muted">--space-xl</code>
            <div class="h-4 bg-primary" :style="{ width: 'var(--space-xl)' }" />
            <span class="body-xs text-muted">3rem</span>
          </div>
          <div class="flex items-center gap-4">
            <code class="w-24 body-xs text-muted">--space-2xl</code>
            <div class="h-4 bg-primary" :style="{ width: 'var(--space-2xl)' }" />
            <span class="body-xs text-muted">4rem</span>
          </div>
        </div>
      </section>

      <!-- Background Patterns -->
      <section class="mb-16">
        <h2 class="title-md mb-8">Patterns de fond</h2>

        <div class="grid md:grid-cols-2 gap-6">
          <div class="h-32 rounded-lg bg-dots-subtle border" :style="{ borderColor: 'var(--color-border)' }">
            <p class="body-xs text-muted p-4">.bg-dots-subtle</p>
          </div>
          <div class="h-32 rounded-lg bg-lines-diagonal bg-surface">
            <p class="body-xs text-muted p-4">.bg-lines-diagonal</p>
          </div>
        </div>
      </section>

      <!-- Brush Highlights -->
      <section class="mb-16">
        <h2 class="title-md mb-8">Effets Brush</h2>
        <p class="body-sm text-muted mb-6">
          Surlignages stylisés utilisés sur la homepage. Couleurs d'accent indépendantes du thème principal.
        </p>

        <div class="space-y-8">
          <div>
            <h3 class="title-sm mb-4">Variante Verte (Emerald)</h3>
            <p class="title-md">
              <span class="highlight-brush">
                <span class="highlight-brush__mark highlight-brush__mark--green" aria-hidden="true" />
                Exemple de texte
              </span>
            </p>
          </div>

          <div>
            <h3 class="title-sm mb-4">Variante Cyan</h3>
            <p class="title-md">
              <span class="highlight-brush">
                <span class="highlight-brush__mark highlight-brush__mark--cyan" aria-hidden="true" />
                Exemple de texte
              </span>
            </p>
          </div>

          <div>
            <h3 class="title-sm mb-4">Combinaison (homepage)</h3>
            <p class="title-md flex items-center gap-2">
              <span class="highlight-brush">
                <span class="highlight-brush__mark highlight-brush__mark--green" aria-hidden="true" />
                Lille
              </span>
              <span class="text-muted">·</span>
              <span class="highlight-brush">
                <span class="highlight-brush__mark highlight-brush__mark--cyan" aria-hidden="true" />
                Freelance
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* Effet surlignage brush */
.highlight-brush {
  position: relative;
  display: inline-block;
  padding: 0.15em 0.4em;
}

.highlight-brush__mark {
  position: absolute;
  left: -2px;
  right: -2px;
  top: 45%;
  height: 30%;
  transform-origin: left center;
  z-index: -1;
  pointer-events: none;
}

/* Variante verte */
.highlight-brush__mark--green {
  background: linear-gradient(
    92deg,
    transparent 2%,
    rgba(34, 197, 94, 0.4) 8%,
    rgba(34, 197, 94, 0.55) 20%,
    rgba(34, 197, 94, 0.5) 50%,
    rgba(34, 197, 94, 0.55) 80%,
    rgba(34, 197, 94, 0.35) 92%,
    transparent 98%
  );
  transform: rotate(-1.5deg) skewX(-4deg);
  border-radius: 3px 2px 4px 2px;
}

/* Variante cyan (plus épais, angle inversé) */
.highlight-brush__mark--cyan {
  background: linear-gradient(
    88deg,
    transparent 3%,
    rgba(6, 182, 212, 0.35) 10%,
    rgba(6, 182, 212, 0.5) 25%,
    rgba(6, 182, 212, 0.45) 50%,
    rgba(6, 182, 212, 0.5) 75%,
    rgba(6, 182, 212, 0.3) 90%,
    transparent 97%
  );
  transform: rotate(1.5deg) skewX(3deg);
  border-radius: 4px 2px 3px 4px;
  top: 40%;
  height: 38%;
}

/* Mode sombre */
:global(.dark) .highlight-brush__mark--green {
  background: linear-gradient(
    92deg,
    transparent 2%,
    rgba(34, 197, 94, 0.3) 8%,
    rgba(34, 197, 94, 0.45) 20%,
    rgba(34, 197, 94, 0.4) 50%,
    rgba(34, 197, 94, 0.45) 80%,
    rgba(34, 197, 94, 0.25) 92%,
    transparent 98%
  );
}

:global(.dark) .highlight-brush__mark--cyan {
  background: linear-gradient(
    88deg,
    transparent 3%,
    rgba(6, 182, 212, 0.3) 10%,
    rgba(6, 182, 212, 0.4) 25%,
    rgba(6, 182, 212, 0.35) 50%,
    rgba(6, 182, 212, 0.4) 75%,
    rgba(6, 182, 212, 0.25) 90%,
    transparent 97%
  );
}
</style>
