<script setup lang="ts">

const { t } = useI18n();
const localePath = useLocalePath();

// SEO
useSeoMeta({
  title: () => t("seo.home.title"),
  description: () => t("seo.home.description"),
  ogTitle: () => t("seo.home.title"),
  ogDescription: () => t("seo.home.description"),
  twitterTitle: () => t("seo.home.title"),
  twitterDescription: () => t("seo.home.description"),
});

defineOgImage('Default', {
  title: `${t("home.title.line1")} ${t("home.title.accent")}`,
  description: t("home.subtitle"),
});

// FAQ items (source de vérité pour le rendu et le schema)
const faqItems = computed(() => [
  { question: t('home.faq.q1.question'), answer: t('home.faq.q1.answer') },
  { question: t('home.faq.q2.question'), answer: t('home.faq.q2.answer') },
  { question: t('home.faq.q3.question'), answer: t('home.faq.q3.answer') },
  { question: t('home.faq.q4.question'), answer: t('home.faq.q4.answer') },
  { question: t('home.faq.q5.question'), answer: t('home.faq.q5.answer') },
])

// Schema.org structured data
useSchemaOrg([
  defineWebSite({
    name: "lille-frontend.dev",
    description: "Studio front-end créatif à Lille",
  }),
  defineWebPage({
    '@type': ['WebPage', 'FAQPage'],
    name: "Accueil",
    description:
      "Studio front-end freelance à Lille. Développement d'interfaces web modernes, accessibles et performantes.",
    mainEntity: () => faqItems.value.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }),
]);

// Schema.org - Services
useSchemaOrg([
  {
    '@type': 'Service',
    name: () => t('home.services.carte.title'),
    description: () => t('home.services.carte.description'),
    serviceType: 'Développement web frontend',
    provider: { '@type': 'LocalBusiness', name: 'lille-frontend.dev', url: 'https://lille-frontend.dev' },
    areaServed: ['Lille', 'Hauts-de-France', 'France'],
    url: 'https://lille-frontend.dev/#service-creation',
  },
  {
    '@type': 'Service',
    name: () => t('home.services.renfort.title'),
    description: () => t('home.services.renfort.description'),
    serviceType: 'Renfort équipe frontend',
    provider: { '@type': 'LocalBusiness', name: 'lille-frontend.dev', url: 'https://lille-frontend.dev' },
    areaServed: ['Lille', 'Hauts-de-France', 'France'],
    url: 'https://lille-frontend.dev/#service-renfort',
  },
  {
    '@type': 'Service',
    name: () => t('home.services.conseil.title'),
    description: () => t('home.services.conseil.description'),
    serviceType: 'Conseil et audit frontend',
    provider: { '@type': 'LocalBusiness', name: 'lille-frontend.dev', url: 'https://lille-frontend.dev' },
    areaServed: ['Lille', 'Hauts-de-France', 'France'],
    url: 'https://lille-frontend.dev/#service-conseil',
  },
]);

// Refs
const brushLille = ref<HTMLElement | null>(null);
const brushFreelance = ref<HTMLElement | null>(null);
const servicesCards = ref<HTMLElement | null>(null);

onMounted(async () => {
  const { default: gsap } = await import("gsap");
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  gsap.registerPlugin(ScrollTrigger);

  // Animation brushs uniquement (hero text visible via CSS)
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (brushLille.value) {
    tl.fromTo(
      brushLille.value,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.7, ease: "power2.out" },
    );
  }
  if (brushFreelance.value) {
    tl.fromTo(
      brushFreelance.value,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.7, ease: "power2.out" },
      "+=0.2",
    );
  }

  // Animation services au scroll
  if (servicesCards.value) {
    const cards = servicesCards.value.children;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: servicesCards.value,
          start: "top 80%",
        },
      },
    );
  }
});

const services = computed(() => [
  {
    key: "carte",
    icon: "i-lucide-sparkles",
  },
  {
    key: "renfort",
    icon: "i-lucide-handshake",
  },
  {
    key: "conseil",
    icon: "i-lucide-lightbulb",
  },
]);

// Logos clients - SVG locaux ou texte fallback
const clients = [
  { name: "Auchan", logo: "/logos/auchan.svg" },
  { name: "Decathlon", logo: "/logos/decathlon.svg" },
  { name: "Leroy Merlin", logo: "/logos/leroymerlin.svg" },
  { name: "AXA", logo: "/logos/axa.svg" },
  { name: "Accenture", logo: "/logos/accenture.svg" },
  { name: "Adeo", logo: "/logos/adeo.svg" },
  { name: "SQLI", logo: null },
  { name: "Verspieren", logo: null },
];

// Valeurs
const values = [
  { key: "quality", icon: "i-lucide-badge-check" },
  { key: "accessibility", icon: "i-lucide-accessibility" },
  { key: "performance", icon: "i-lucide-gauge" },
  { key: "expertise", icon: "i-lucide-award" },
];

// Technologies / Stack
const technologies = [
  { name: "Vue.js", icon: "i-simple-icons-vuedotjs" },
  { name: "Nuxt", icon: "i-simple-icons-nuxtdotjs" },
  { name: "React", icon: "i-simple-icons-react" },
  { name: "Svelte", icon: "i-simple-icons-svelte" },
  { name: "TypeScript", icon: "i-simple-icons-typescript" },
  { name: "CSS3", icon: "i-simple-icons-css3" },
  { name: "GSAP", icon: "i-simple-icons-greensock" },
  { name: "Figma", icon: "i-simple-icons-figma" },
  { name: "Shopify", icon: "i-simple-icons-shopify" },
  { name: "WordPress", icon: "i-simple-icons-wordpress" },
];
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="section bg-dots-subtle">
      <div class="container">
        <div class="max-w-4xl">
          <!-- Tagline -->
          <p class="tagline mb-8">
            <span class="highlight-brush">
              <span
                ref="brushLille"
                class="highlight-brush__mark highlight-brush__mark--green"
                aria-hidden="true"
              />
              {{ t("home.tagline_lille") }}
            </span>
            <span class="tagline__separator">·</span>
            <span class="highlight-brush">
              <span
                ref="brushFreelance"
                class="highlight-brush__mark highlight-brush__mark--cyan"
                aria-hidden="true"
              />
              {{ t("home.tagline_freelance") }}
            </span>
          </p>

          <!-- Title with accent -->
          <h1 class="title-hero mb-6">
            {{ t("home.title.line1") }}
            <span class="accent">{{ t("home.title.accent") }}</span>
          </h1>

          <!-- Subtitle -->
          <p class="body-lg text-muted max-w-2xl mb-10">
            {{ t("home.subtitle") }}
          </p>

          <!-- CTAs -->
          <div class="flex flex-wrap gap-4">
            <NuxtLink
              :to="localePath('/contact')"
              class="btn btn-primary btn-lg"
            >
              {{ t("home.cta.contact") }}
            </NuxtLink>
            <NuxtLink :to="localePath('/about')" class="btn btn-outline btn-lg">
              {{ t("home.cta.about") }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="section bg-surface bg-lines-diagonal">
      <div class="container">
        <h2 class="title-lg text-center mb-16">
          {{ t("home.services.title") }}
        </h2>

        <div ref="servicesCards" class="grid gap-8 md:grid-cols-3">
          <article
            v-for="(service, index) in services"
            :id="`service-${service.key === 'carte' ? 'creation' : service.key}`"
            :key="service.key"
            class="card card-hover text-center"
          >
            <!-- Illustrations hand-drawn pour chaque service -->
            <div class="mb-6">
              <ServiceCreation v-if="index === 0" class="w-34 h-34 mx-auto" />
              <ServiceTeam v-else-if="index === 1" class="w-34 h-34 mx-auto" />
              <ServiceConsulting
                v-else-if="index === 2"
                class="w-34 h-34 mx-auto"
              />
            </div>

            <!-- Title -->
            <h3 class="title-sm mb-3">
              {{ t(`home.services.${service.key}.title`) }}
            </h3>

            <!-- Description -->
            <p class="body-sm text-muted">
              {{ t(`home.services.${service.key}.description`) }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="section">
      <div class="container">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="title-lg mb-6">
            {{ t("home.about_section.title") }}
          </h2>

          <p class="body-lg text-muted mb-10">
            {{ t("home.about_section.description") }}
          </p>

          <NuxtLink
            :to="localePath('/about')"
            class="btn btn-outline btn-lg mb-16"
          >
            {{ t("home.about_section.cta") }}
          </NuxtLink>

          <!-- Clients logos -->
          <div class="clients-section">
            <p class="clients-label">
              {{ t("home.about_section.clients_label") }}
            </p>
            <div class="clients-grid">
              <div
                v-for="client in clients"
                :key="client.name"
                class="client-logo"
                :title="client.name"
              >
                <img
                  v-if="client.logo"
                  :src="client.logo"
                  :alt="client.name"
                  class="client-img"
                >
                <span v-else class="client-text">{{ client.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="section section-values">
      <div class="container">
        <h2 class="title-lg section-title">
          {{ t("home.values.title") }}
        </h2>

        <div class="values-grid">
          <article v-for="value in values" :key="value.key" class="value-item">
            <div class="value-icon">
              <UIcon :name="value.icon" class="icon" />
            </div>

            <h3 class="value-title">
              {{ t(`home.values.${value.key}.title`) }}
            </h3>

            <p class="value-description">
              {{ t(`home.values.${value.key}.description`) }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="section section-faq bg-dots-subtle">
      <div class="container">
        <div class="faq-content">
          <h2 class="title-lg text-center mb-12">
            {{ t('home.faq.title') }}
          </h2>
          <div class="faq-list">
            <details
              v-for="item in faqItems"
              :key="item.question"
              class="faq-item"
            >
              <summary class="faq-question">
                {{ item.question }}
                <span class="faq-icon" aria-hidden="true" />
              </summary>
              <p class="faq-answer">{{ item.answer }}</p>
            </details>
          </div>
        </div>
      </div>
    </section>

    <!-- Stack / Technologies Section -->
    <section class="section section-stack">
      <div class="container">
        <div class="stack-content">
          <h2 class="title-lg">
            {{ t("home.stack.title") }}
          </h2>

          <p class="stack-description">
            {{ t("home.stack.description") }}
          </p>

          <div class="tech-grid">
            <div
              v-for="tech in technologies"
              :key="tech.name"
              class="tech-item"
              :title="tech.name"
            >
              <UIcon :name="tech.icon" class="tech-icon" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero - animation CSS (pas de dépendance JS, FCP/LCP non bloqué) */
@keyframes fade-up {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

.max-w-4xl > * {
  animation: fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.max-w-4xl > *:nth-child(1) { animation-delay: 0ms; }
.max-w-4xl > *:nth-child(2) { animation-delay: 150ms; }
.max-w-4xl > *:nth-child(3) { animation-delay: 280ms; }
.max-w-4xl > *:nth-child(4) { animation-delay: 400ms; }

/* Tagline */
.tagline {
  display: flex;
  align-items: center;
  gap: 0.4em;
  font-weight: 500;
  letter-spacing: 0.05em;
}

.tagline__separator {
  opacity: 0.4;
}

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

/* Variante verte - Lille */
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

/* Variante cyan - Freelance (plus épais, angle inversé) */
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

/* -- Clients Section -- */
.clients-section {
  margin-top: 4rem;
  padding-top: 3rem;
  border-top: 1px solid var(--color-border, #e5e7eb);
}

.clients-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-muted, #888);
  margin-bottom: 1.5rem;
}

.clients-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 2rem;
}

@media (min-width: 768px) {
  .clients-grid {
    gap: 3rem;
  }
}

.client-logo {
  display: flex;
  align-items: center;
  justify-content: center;
}

.client-img {
  height: 1.75rem;
  width: auto;
  max-width: 6rem;
  object-fit: contain;
  opacity: 0.5;
  filter: grayscale(100%) brightness(0.8);
  transition: all 0.3s ease;
}

.client-img:hover {
  opacity: 1;
  filter: grayscale(0%) brightness(1);
}

.client-text {
  font-family: var(--font-display, system-ui);
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text, #111);
  opacity: 0.35;
  transition: opacity 0.3s ease;
}

.client-text:hover {
  opacity: 0.7;
}

:global(.dark) .client-text {
  color: var(--color-text, #fff);
}

/* -- Values Section -- */
.section-values {
  background: var(--color-surface, #f9fafb);
}

.section-title {
  text-align: center;
  margin-bottom: 4rem;
}

.values-grid {
  display: grid;
  gap: 2rem;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .values-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .values-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.value-item {
  text-align: center;
}

.value-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: rgba(var(--color-primary-rgb, 6, 182, 212), 0.1);
  margin-bottom: 1rem;
}

.value-icon .icon {
  width: 1.5rem;
  height: 1.5rem;
  color: var(--color-primary, #06b6d4);
}

.value-title {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.value-description {
  font-size: 0.875rem;
  color: var(--color-muted, #888);
  line-height: 1.6;
}

/* -- FAQ Section -- */
.faq-content {
  max-width: 48rem;
  margin: 0 auto;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 0;
  border-top: 1px solid var(--color-border, #e5e7eb);
}

.faq-item {
  border-bottom: 1px solid var(--color-border, #e5e7eb);
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text, #111);
  cursor: pointer;
  list-style: none;
  transition: color 0.2s ease;
}

.faq-question::-webkit-details-marker {
  display: none;
}

.faq-question:hover {
  color: var(--color-primary, #06b6d4);
}

.faq-icon {
  flex-shrink: 0;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;
  border: 1.5px solid currentColor;
  position: relative;
  transition: transform 0.25s ease;
}

.faq-icon::before,
.faq-icon::after {
  content: '';
  position: absolute;
  background: currentColor;
  border-radius: 2px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.faq-icon::before {
  width: 8px;
  height: 1.5px;
}

.faq-icon::after {
  width: 1.5px;
  height: 8px;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

details[open] .faq-icon::after {
  transform: translate(-50%, -50%) rotate(90deg);
  opacity: 0;
}

.faq-answer {
  padding: 0 0 1.25rem;
  color: var(--color-muted, #888);
  line-height: 1.7;
  font-size: 0.9375rem;
}

/* -- Stack Section -- */
.section-stack {
  background: var(--color-bg, #fff);
}

.stack-content {
  max-width: 48rem;
  margin: 0 auto;
  text-align: center;
}

.stack-description {
  color: var(--color-muted, #888);
  margin-bottom: 3rem;
}

.tech-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}

@media (min-width: 640px) {
  .tech-grid {
    flex-wrap: nowrap;
    gap: 1.25rem;
  }
}

@media (min-width: 768px) {
  .tech-grid {
    gap: 1.5rem;
  }
}

@media (min-width: 1024px) {
  .tech-grid {
    gap: 2rem;
  }
}

.tech-item {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tech-icon {
  width: 2rem;
  height: 2rem;
  opacity: 0.6;
  transition: opacity 0.3s ease;
}

.tech-icon:hover {
  opacity: 1;
}

@media (min-width: 768px) {
  .tech-icon {
    width: 2.25rem;
    height: 2.25rem;
  }
}

@media (min-width: 1024px) {
  .tech-icon {
    width: 2.5rem;
    height: 2.5rem;
  }
}
</style>

<style>
/* Dark mode - non scoped pour fonctionner avec .dark sur html */
.dark .client-img {
  filter: grayscale(100%) brightness(1.5);
  opacity: 0.6;
}

.dark .client-img:hover {
  filter: grayscale(0%) brightness(1);
  opacity: 1;
}
</style>
