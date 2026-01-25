<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()

const navItems = computed(() => [
  { label: t('nav.about'), to: localePath('/about/jsperu') }, // TODO: pointer vers /about quand la page sera prête
  // { label: t('nav.blog'), to: localePath('/blog') }, // TODO: réactiver quand il y aura du contenu
  { label: t('nav.contact'), to: localePath('/contact') },
])

function toggleColorMode() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 print:hidden">
    <div class="container py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <NuxtLink :to="localePath('/')" class="logo-label">
          <span class="font-accent not-italic">Lille</span><br>
          <span class="uppercase tracking-wide">Frontend.</span>
        </NuxtLink>

        <!-- Right side: Nav + CTA + Controls -->
        <div class="flex items-center gap-4">
          <!-- Navigation pill -->
          <nav class="hidden md:flex nav-pill">
            <NuxtLink
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="nav-link"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>

          <!-- Language Switcher -->
          <LanguageSwitcher />

          <!-- Dark Mode Toggle -->
          <button
            class="icon-btn bg-surface"
            :aria-label="colorMode.value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="toggleColorMode"
          >
            <UIcon
              :name="colorMode.value === 'dark' ? 'i-lucide-sun' : 'i-lucide-moon'"
              class="w-5 h-5"
            />
          </button>
        </div>
      </div>
    </div>
  </header>

  <!-- Spacer to prevent content from going under fixed header -->
  <div class="h-20 print:hidden" />
</template>

<style scoped>
.logo-label {
  display: inline-block;
  font-family: var(--font-display);
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.3;
  text-decoration: none;
  padding: 0.6rem 0.85rem;
  background-color: var(--color-text);
  color: var(--color-bg);
  /* Coin coupé en haut à droite */
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%);
  transition: transform var(--duration-fast) var(--ease-smooth);
}

.logo-label:hover {
  transform: rotate(-2deg) scale(1.05);
}

.font-accent {
  font-family: var(--font-accent);
}

.nav-link {
  padding: 0.5rem 1rem;
  border-radius: var(--radius-full);
  font-family: var(--font-display);
  font-weight: 500;
  font-size: var(--text-small);
  color: var(--color-text);
  text-decoration: none;
  transition: all var(--duration-fast) var(--ease-smooth);
}

.nav-link:hover {
  color: var(--color-primary);
}

.nav-link.router-link-active {
  background-color: var(--color-primary);
  color: white;
}

.bg-surface {
  background-color: var(--color-surface);
}
</style>
