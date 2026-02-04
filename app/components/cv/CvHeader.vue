<script setup lang="ts">
interface Profile {
  network: string
  username?: string
  url: string
}

interface Location {
  city?: string
  postalCode?: string
  countryCode?: string
  region?: string
}

interface Basics {
  name: string
  label?: string
  image?: string
  email?: string
  phone?: string
  url?: string
  summary?: string
  location?: Location
  profiles?: Profile[]
}

defineProps<{
  basics: Basics
}>()

const phoneRevealed = ref(false)

const getNetworkIcon = (network: string): string => {
  const icons: Record<string, string> = {
    LinkedIn: 'i-simple-icons-linkedin',
    GitHub: 'i-simple-icons-github',
    GitLab: 'i-simple-icons-gitlab',
    Twitter: 'i-simple-icons-x',
  }
  return icons[network] || 'i-lucide-link'
}
</script>

<template>
  <header class="cv-header mb-12 print:mb-4 print:break-inside-avoid">
    <div>
        <h1 class="title-lg print:text-2xl">
          {{ basics.name }}
        </h1>
        <p v-if="basics.label" class="title-sm text-primary mt-1 print:text-lg print:text-gray-700">
          {{ basics.label }}
        </p>

        <!-- Contact -->
        <div class="flex flex-wrap gap-x-4 gap-y-1 mt-4 body-sm text-muted print:text-xs">
          <span v-if="basics.location?.city" class="flex items-center gap-1.5">
            <UIcon name="i-lucide-map-pin" class="w-4 h-4" />
            {{ basics.location.postalCode }} {{ basics.location.city }}
          </span>
          <template v-if="basics.phone">
            <a v-if="phoneRevealed" :href="`tel:${basics.phone}`" class="flex items-center gap-1.5 hover:text-primary transition-colors">
              <UIcon name="i-lucide-phone" class="w-4 h-4" />
              {{ basics.phone }}
            </a>
            <button v-else class="flex items-center gap-1.5 hover:text-primary transition-colors print:hidden" @click="phoneRevealed = true">
              <UIcon name="i-lucide-phone" class="w-4 h-4" />
              Afficher le téléphone
            </button>
            <!-- Version print : toujours visible -->
            <span v-if="!phoneRevealed" class="hidden print:flex items-center gap-1.5">
              <UIcon name="i-lucide-phone" class="w-4 h-4" />
              {{ basics.phone }}
            </span>
          </template>
          <a v-if="basics.email" :href="`mailto:${basics.email}`" class="flex items-center gap-1.5 hover:text-primary transition-colors">
            <UIcon name="i-lucide-mail" class="w-4 h-4" />
            {{ basics.email }}
          </a>
          <a v-if="basics.url" :href="basics.url" target="_blank" class="flex items-center gap-1.5 hover:text-primary transition-colors">
            <UIcon name="i-lucide-globe" class="w-4 h-4" />
            {{ basics.url.replace('https://', '') }}
          </a>
        </div>

        <!-- Social profiles -->
        <div v-if="basics.profiles?.length" class="flex gap-2 mt-4 print:hidden">
          <a
            v-for="profile in basics.profiles"
            :key="profile.network"
            :href="profile.url"
            target="_blank"
            class="icon-btn"
            :aria-label="profile.network"
          >
            <UIcon :name="getNetworkIcon(profile.network)" class="w-5 h-5" />
          </a>
        </div>
    </div>

    <!-- Summary -->
    <p v-if="basics.summary" class="mt-8 body-lg text-muted leading-relaxed max-w-3xl print:text-sm print:mt-4">
      {{ basics.summary }}
    </p>
  </header>
</template>
