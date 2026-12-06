<script setup lang="ts">
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const { t } = useI18n();
const localePath = useLocalePath();

// SEO
useSeoMeta({
  title: () => t("seo.about.title"),
  description: () => t("seo.about.description"),
  ogTitle: () => t("seo.about.title"),
  ogDescription: () => t("seo.about.description"),
  twitterTitle: () => t("seo.about.title"),
  twitterDescription: () => t("seo.about.description"),
});

defineOgImage('Default', {
  title: t("about.hero.title"),
  description: t("about.hero.description"),
});

// Schema.org structured data
useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('nav.home'), item: '/' },
      { name: t('nav.about'), item: '/about' },
    ],
  }),
  defineWebPage({
    name: "À propos",
    description:
      "Studio front-end créatif à Lille. 15 ans d'expérience au service de grandes entreprises et startups.",
  }),
]);

// Refs for animations
const heroContent = ref<HTMLElement | null>(null);
const journeySection = ref<HTMLElement | null>(null);
const founderSection = ref<HTMLElement | null>(null);

onMounted(() => {
  // Hero animation
  if (heroContent.value) {
    const children = heroContent.value.children;
    gsap.fromTo(
      children,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" },
    );
  }

  // Journey section animation
  if (journeySection.value) {
    gsap.fromTo(
      journeySection.value,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: journeySection.value,
          start: "top 80%",
        },
      },
    );
  }

  // Founder section animation
  if (founderSection.value) {
    gsap.fromTo(
      founderSection.value,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: founderSection.value,
          start: "top 80%",
        },
      },
    );
  }
});

// Client logos (reused from homepage)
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
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="section bg-dots-subtle">
      <div class="container">
        <div class="hero-grid">
          <div ref="heroContent" class="hero-content">
            <!-- Eyebrow -->
            <p class="eyebrow mb-6">
              {{ t("about.hero.eyebrow") }}
            </p>

            <!-- Title -->
            <h1 class="title-lg mb-6">
              {{ t("about.hero.title") }}
            </h1>

            <!-- Description -->
            <p class="body-lg text-muted max-w-2xl">
              {{ t("about.hero.description") }}
            </p>

            <!-- CTA 3points -->
            <a
              href="https://3points.app"
              target="_blank"
              rel="noopener"
              class="btn btn-outline mt-8 inline-flex items-center gap-2"
            >
              {{ t("about.hero.cta3points") }}
              <UIcon name="i-lucide-arrow-up-right" class="w-4 h-4" />
            </a>
          </div>

          <!-- Hero Illustration -->
          <div class="hero-illustration">
            <AboutHeroIllu />
          </div>
        </div>
      </div>
    </section>

    <!-- Journey Section -->
    <section class="section">
      <div class="container">
        <div ref="journeySection" class="max-w-3xl mx-auto text-center">
          <h2 class="title-lg mb-6">
            {{ t("about.journey.title") }}
          </h2>

          <p class="body-lg text-muted">
            {{ t("about.journey.description") }}
          </p>
        </div>
      </div>
    </section>

    <!-- Founder Section -->
    <section class="section bg-surface">
      <div class="container">
        <div ref="founderSection" class="max-w-3xl mx-auto">
          <h2 class="title-lg text-center mb-10">
            {{ t("about.founder.title") }}
          </h2>

          <div class="founder-card">
            <!-- Avatar illustration -->
            <div class="founder-avatar-illu">
              <AboutFounderIllu />
            </div>

            <div class="founder-info">
              <h3 class="founder-name">
                {{ t("about.founder.name") }}
              </h3>
              <p class="founder-role">
                {{ t("about.founder.role") }}
              </p>
              <p class="founder-bio">
                {{ t("about.founder.bio") }}
              </p>
              <p class="founder-passion">
                {{ t("about.founder.passionStart") }}
                <a
                  href="https://3points.app/blog"
                  target="_blank"
                  rel="noopener"
                  class="founder-link"
                >{{ t("about.founder.passionLink") }}</a
                >{{ t("about.founder.passionEnd") }}
              </p>
              <p class="founder-hook">
                {{ t("about.founder.hook") }}
              </p>
              <p class="founder-network">
                {{ t("about.founder.network") }}
              </p>
              <div class="founder-ctas">
                <NuxtLink
                  :to="localePath('/about/jsperu')"
                  class="btn btn-primary"
                >
                  {{ t("about.founder.ctaResume") }}
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Clients Section -->
    <section class="section">
      <div class="container">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="title-lg mb-10">
            {{ t("about.clients.title") }}
          </h2>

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
    </section>

    <!-- CTA Section -->
    <section class="section bg-surface">
      <div class="container">
        <div class="cta-inline">
          <span class="cta-text">{{ t("about.cta.title") }}</span>
          <NuxtLink :to="localePath('/contact')" class="btn btn-primary">
            {{ t("about.cta.button") }}
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Eyebrow */
.eyebrow {
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-primary, #06b6d4);
}

/* Founder Card */
.founder-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .founder-card {
    flex-direction: row;
    text-align: left;
    gap: 2rem;
  }
}

.founder-avatar-illu {
  flex-shrink: 0;
}

/* Hero Grid */
.hero-grid {
  display: grid;
  gap: 2rem;
  align-items: center;
}

@media (min-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
}

.hero-content {
  max-width: 3xl;
}

.hero-illustration {
  display: none;
}

@media (min-width: 1024px) {
  .hero-illustration {
    display: block;
    max-width: 400px;
    margin: 0 auto;
  }
}

.founder-info {
  flex: 1;
}

.founder-name {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.founder-role {
  font-size: 0.875rem;
  color: var(--color-primary, #06b6d4);
  font-weight: 500;
  margin-bottom: 1rem;
}

.founder-bio {
  color: var(--color-muted, #888);
  line-height: 1.6;
}

.founder-passion {
  color: var(--color-muted, #888);
  line-height: 1.6;
  margin-top: 1rem;
}

.founder-link {
  color: var(--color-primary, #06b6d4);
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: opacity 0.2s ease;
}

.founder-link:hover {
  opacity: 0.8;
}

.founder-hook {
  color: var(--color-text, #111);
  font-style: italic;
  margin-top: 1rem;
}

:global(.dark) .founder-hook {
  color: var(--color-text, #fff);
}

.founder-network {
  color: var(--color-muted, #888);
  line-height: 1.6;
  margin-top: 1rem;
}

.founder-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

/* CTA inline */
.cta-inline {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

@media (min-width: 640px) {
  .cta-inline {
    flex-direction: row;
    justify-content: center;
    gap: 1.5rem;
  }
}

.cta-text {
  font-size: 1.25rem;
  font-weight: 600;
}

/* Clients Grid */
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
