<script setup lang="ts">
const { t } = useI18n()

// SEO
useSeoMeta({
  title: () => t('seo.contact.title'),
  description: () => t('seo.contact.description'),
  ogTitle: () => t('seo.contact.title'),
  ogDescription: () => t('seo.contact.description'),
  twitterTitle: () => t('seo.contact.title'),
  twitterDescription: () => t('seo.contact.description'),
})

defineOgImage('Default', {
  title: `${t('contact.title.line1')} ${t('contact.title.line2')}`,
  description: t('contact.description'),
})

const faqItems = computed(() => [
  { question: t('contact.faq.q1.question'), answer: t('contact.faq.q1.answer') },
  { question: t('contact.faq.q2.question'), answer: t('contact.faq.q2.answer') },
  { question: t('contact.faq.q3.question'), answer: t('contact.faq.q3.answer') },
  { question: t('contact.faq.q4.question'), answer: t('contact.faq.q4.answer') },
])

// Schema.org structured data
useSchemaOrg([
  defineWebPage({
    '@type': ['ContactPage', 'FAQPage'],
    name: () => t('seo.contact.title'),
    description: () => t('seo.contact.description'),
    mainEntity: () => faqItems.value.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }),
])
</script>

<template>
  <div>
  <div class="contact-page">
    <!-- Background pattern -->
    <div class="contact-bg" />

    <!-- Decorative envelope illustration - hand-drawn style -->
    <svg class="deco-illustration" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <!-- Enveloppe - contour principal (légèrement irrégulier) -->
      <path
        d="M45 65c-2 1-5 4-5 8l1 152c0 6 4 11 10 12l298 2c7 0 12-5 12-11l-1-155c0-5-3-9-7-10l-151-1-157 3z"
        stroke="var(--color-primary)"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="envelope-body"
      />
      <!-- Rabat de l'enveloppe (triangle du haut) -->
      <path
        d="M42 72c2-1 68 52 108 85 20 16 32 25 50 25 19 0 32-10 52-26 38-31 103-82 106-84"
        stroke="var(--color-primary)"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="envelope-flap"
      />
      <!-- Ligne décorative intérieure -->
      <path
        d="M85 195c45-2 95 1 140-1 42-2 88 2 130 0"
        stroke="var(--color-primary)"
        stroke-width="1.5"
        stroke-linecap="round"
        fill="none"
        opacity="0.3"
        class="envelope-line1"
      />
      <path
        d="M85 215c35 1 70-1 105 1 30 1 60-1 90 0"
        stroke="var(--color-primary)"
        stroke-width="1.5"
        stroke-linecap="round"
        fill="none"
        opacity="0.3"
        class="envelope-line2"
      />
      <!-- Sceau de cire -->
      <circle
        cx="200"
        cy="148"
        r="22"
        stroke="var(--color-secondary)"
        stroke-width="2.5"
        fill="none"
        class="seal-outer"
      />
      <circle
        cx="200"
        cy="148"
        r="14"
        stroke="var(--color-secondary)"
        stroke-width="1.5"
        fill="none"
        opacity="0.6"
        class="seal-inner"
      />
      <!-- Petite étoile/marque au centre du sceau -->
      <path
        d="M200 140l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z"
        stroke="var(--color-secondary)"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="seal-star"
      />
      <!-- Points décoratifs -->
      <circle cx="70" cy="100" r="3" fill="var(--color-primary)" opacity="0.4" />
      <circle cx="330" cy="100" r="3" fill="var(--color-primary)" opacity="0.4" />
      <circle cx="200" cy="235" r="2" fill="var(--color-secondary)" opacity="0.6" />
    </svg>

    <div class="container contact-content">
      <!-- Main content -->
      <div class="contact-main">
        <!-- Eyebrow -->
        <p class="contact-eyebrow">
          {{ t('contact.eyebrow') }}
        </p>

        <!-- Giant headline -->
        <h1 class="contact-title">
          <span class="title-line">{{ t('contact.title.line1') }}</span>
          <span class="title-line">
            <span class="font-accent">{{ t('contact.title.accent') }}</span>
            {{ t('contact.title.line2') }}
          </span>
        </h1>

        <!-- Description -->
        <p class="contact-description">
          {{ t('contact.description') }}
        </p>

        <!-- Single CTA -->
        <a
          href="mailto:contact@lille-frontend.dev?subject=Prise de contact"
          class="contact-cta"
        >
          <span>{{ t('contact.cta') }}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>

      <!-- Email display -->
      <div class="contact-email">
        <span class="email-label">{{ t('contact.emailLabel') }}</span>
        <a href="mailto:contact@lille-frontend.dev" class="email-address">
          contact@lille-frontend.dev
        </a>
      </div>
    </div>
  </div>

  <!-- FAQ Section -->
  <section class="section bg-dots-subtle">
    <div class="container">
      <div class="faq-content">
        <h2 class="title-lg text-center mb-12">
          {{ t('contact.faq.title') }}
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
  </div>
</template>

<style scoped>
.contact-page {
  min-height: calc(100vh - 5rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

/* Background pattern - diagonal lines */
.contact-bg {
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 60px,
      var(--color-border) 60px,
      var(--color-border) 61px
    );
  opacity: 0.5;
  pointer-events: none;
}

/* Decorative envelope illustration */
.deco-illustration {
  position: absolute;
  right: -5%;
  top: 50%;
  transform: translateY(-50%) rotate(-8deg);
  width: clamp(280px, 45vw, 550px);
  height: auto;
  pointer-events: none;
  opacity: 0.85;
}

/* Animation séquentielle de l'enveloppe */
.envelope-body {
  stroke-dasharray: 1200;
  stroke-dashoffset: 1200;
  animation: draw 1.8s ease-out forwards;
}

.envelope-flap {
  stroke-dasharray: 600;
  stroke-dashoffset: 600;
  animation: draw 1.2s ease-out 0.8s forwards;
}

.envelope-line1 {
  stroke-dasharray: 400;
  stroke-dashoffset: 400;
  animation: draw 0.8s ease-out 1.6s forwards;
}

.envelope-line2 {
  stroke-dasharray: 300;
  stroke-dashoffset: 300;
  animation: draw 0.6s ease-out 1.9s forwards;
}

.seal-outer {
  stroke-dasharray: 150;
  stroke-dashoffset: 150;
  animation: draw 0.8s ease-out 2s forwards;
}

.seal-inner {
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  animation: draw 0.6s ease-out 2.4s forwards;
}

.seal-star {
  stroke-dasharray: 80;
  stroke-dashoffset: 80;
  animation: draw 0.5s ease-out 2.7s forwards;
}

@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}

.contact-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-3xl);
  padding-top: var(--space-2xl);
  padding-bottom: var(--space-2xl);
}

.contact-main {
  max-width: 900px;
}

/* Eyebrow */
.contact-eyebrow {
  font-family: var(--font-display);
  font-size: var(--text-small);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--color-primary);
  margin-bottom: var(--space-lg);
}

/* Giant headline */
.contact-title {
  font-family: var(--font-display);
  font-size: var(--text-hero);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.03em;
  color: var(--color-text);
  margin-bottom: var(--space-xl);
}

.title-line {
  display: block;
}

.title-line .font-accent {
  font-family: var(--font-accent);
  font-style: italic;
  font-weight: 400;
  color: var(--color-primary);
}

/* Description */
.contact-description {
  font-family: var(--font-body);
  font-size: var(--text-body-lg);
  line-height: 1.7;
  color: var(--color-text-muted);
  max-width: 550px;
  margin-bottom: var(--space-xl);
}

/* CTA Button */
.contact-cta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: 700;
  color: var(--color-primary-fg);
  background: var(--color-primary);
  padding: 1.25rem 2.5rem;
  border-radius: var(--radius-full);
  text-decoration: none;
  transition: all var(--duration-normal) var(--ease-smooth);
}

.contact-cta:hover {
  background: var(--color-primary-hover);
  transform: translateY(-3px);
  box-shadow: 0 10px 30px color-mix(in srgb, var(--color-primary) 30%, transparent);
}

.contact-cta svg {
  transition: transform var(--duration-normal) var(--ease-smooth);
}

.contact-cta:hover svg {
  transform: translateX(4px);
}

/* Email display */
.contact-email {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.email-label {
  font-family: var(--font-display);
  font-size: var(--text-small);
  font-weight: 500;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.email-address {
  font-family: var(--font-accent);
  font-size: var(--text-title-sm);
  font-style: italic;
  color: var(--color-text);
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-smooth);
}

.email-address:hover {
  color: var(--color-primary);
}

/* Responsive */
@media (min-width: 768px) {
  .contact-content {
    padding-top: var(--space-3xl);
    padding-bottom: var(--space-3xl);
  }

  .deco-illustration {
    right: 2%;
    opacity: 0.9;
  }
}

@media (min-width: 1024px) {
  .contact-page {
    min-height: calc(100vh - 5rem);
  }

  .contact-content {
    justify-content: space-between;
    min-height: 70vh;
  }
}

/* -- FAQ Section -- */
.faq-content {
  max-width: 48rem;
  margin: 0 auto;
}

.faq-list {
  display: flex;
  flex-direction: column;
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
  color: var(--color-text);
  cursor: pointer;
  list-style: none;
  transition: color 0.2s ease;
}

.faq-question::-webkit-details-marker {
  display: none;
}

.faq-question:hover {
  color: var(--color-primary);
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
  color: var(--color-text-muted);
  line-height: 1.7;
  font-size: 0.9375rem;
}

@media (prefers-reduced-motion: reduce) {
  .envelope-body,
  .envelope-flap,
  .envelope-line1,
  .envelope-line2,
  .seal-outer,
  .seal-inner,
  .seal-star {
    animation: none;
    stroke-dasharray: none;
    stroke-dashoffset: 0;
  }

  .contact-cta:hover {
    transform: none;
  }

  .contact-cta:hover svg {
    transform: none;
  }
}
</style>
