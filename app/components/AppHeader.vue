<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()
const route = useRoute()

const menuOpen = ref(false)
const scrolled = ref(false)

const onScroll = () => { scrolled.value = window.scrollY > 20 }

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})

const navItems = computed(() => [
  { label: t('nav.about'), to: localePath('/about') },
  { label: t('nav.blog'), to: localePath('/blog') },
  { label: t('nav.contact'), to: localePath('/contact') },
])

function toggleColorMode() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

watch(() => route.path, () => {
  menuOpen.value = false
})
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 print:hidden" :class="{ 'header-scrolled': scrolled }">
    <div class="container py-4">
      <div class="flex items-center justify-between">
        <NuxtLink :to="localePath('/')" class="logo-label">
          <span class="font-accent not-italic">Lille</span><br>
          <span class="uppercase tracking-wide">Frontend.</span>
        </NuxtLink>

        <div class="flex items-center gap-4">
          <div class="hidden md:flex items-center gap-4">
            <nav class="nav-pill" :aria-label="t('nav.main')">
              <NuxtLink
                v-for="item in navItems"
                :key="item.to"
                :to="item.to"
                class="nav-link"
              >
                {{ item.label }}
              </NuxtLink>
            </nav>
            <LanguageSwitcher />
            <ClientOnly>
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
              <template #fallback>
                <span class="icon-btn bg-surface" aria-hidden="true" />
              </template>
            </ClientOnly>
          </div>

          <button
            class="icon-btn bg-surface md:!hidden"
            :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
            :aria-expanded="menuOpen"
            @click="menuOpen = !menuOpen"
          >
            <UIcon
              :name="menuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
              class="w-5 h-5"
            />
          </button>
        </div>
      </div>
    </div>
  </header>

  <Transition name="mobile-menu">
    <div
      v-if="menuOpen"
      class="mobile-menu fixed inset-0 z-40 md:hidden"
      @click.self="menuOpen = false"
    >
      <nav class="mobile-nav" :aria-label="t('nav.mobile')">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="mobile-nav-link"
        >
          {{ item.label }}
        </NuxtLink>

        <div class="mobile-nav-controls">
          <LanguageSwitcher />
          <ClientOnly>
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
            <template #fallback>
              <span class="icon-btn bg-surface" aria-hidden="true" />
            </template>
          </ClientOnly>
        </div>
      </nav>
    </div>
  </Transition>

  <div class="h-20 print:hidden" />
</template>

<style scoped>
header {
  transition: background-color var(--duration-fast) var(--ease-smooth), box-shadow var(--duration-fast) var(--ease-smooth);
}

.header-scrolled {
  background-color: var(--color-bg);
  box-shadow: 0 1px 0 var(--color-surface), 0 4px 16px rgba(0, 0, 0, 0.08);
}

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
  color: var(--color-primary-fg);
}

.bg-surface {
  background-color: var(--color-surface);
}

.mobile-menu {
  background-color: var(--color-bg);
  display: flex;
  flex-direction: column;
  padding-top: 5rem;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1.5rem 1.5rem;
}

.mobile-nav-link {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-text);
  text-decoration: none;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--color-surface);
  transition: color var(--duration-fast) var(--ease-smooth), padding-left var(--duration-fast) var(--ease-smooth);
}

.mobile-nav-link:hover {
  color: var(--color-primary);
  padding-left: 0.5rem;
}

.mobile-nav-link.router-link-active {
  color: var(--color-primary);
}

.mobile-nav-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-top: 1.5rem;
  margin-top: 0.5rem;
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity var(--duration-fast) var(--ease-smooth), transform var(--duration-fast) var(--ease-smooth);
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}
</style>