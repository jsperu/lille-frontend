<script setup lang="ts">
const { t } = useI18n()

// SEO
useSeoMeta({
  title: () => t('seo.contact.title'),
  description: () => t('seo.contact.description'),
  ogTitle: () => t('seo.contact.title'),
  ogDescription: () => t('seo.contact.description'),
  ogImage: 'https://lille-frontend.dev/og-image.png',
  twitterTitle: () => t('seo.contact.title'),
  twitterDescription: () => t('seo.contact.description'),
})
</script>

<template>
  <div class="contact-page">
    <!-- Background pattern -->
    <div class="contact-bg" />

    <!-- Decorative envelope illustration - hand-drawn style -->
    <svg class="deco-illustration" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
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
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
  color: white;
  background: var(--color-primary);
  padding: 1.25rem 2.5rem;
  border-radius: var(--radius-full);
  text-decoration: none;
  transition: all var(--duration-normal) var(--ease-smooth);
}

.contact-cta:hover {
  background: var(--color-primary-hover);
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(255, 107, 61, 0.3);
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
</style>
