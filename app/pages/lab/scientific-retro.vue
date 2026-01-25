<script setup lang="ts">
const styleName = 'Scientific Retro'

useHead({
  title: `Lab: ${styleName}`,
})

// Oscilloscope wave points - single smooth wave
const oscilloscopePoints = computed(() => {
  const points = []
  const segments = 60
  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * 300
    const y = 75 + Math.sin(i * 0.15) * 25 + Math.sin(i * 0.08) * 15
    points.push(`${x},${y}`)
  }
  return `M${points.join(' L')}`
})

// Circular radar/scope visualization
const radarLines = computed(() => {
  const lines = []
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2
    const length = 40 + Math.sin(i * 2.5) * 15
    lines.push({
      x2: 60 + Math.cos(angle) * length,
      y2: 60 + Math.sin(angle) * length,
      opacity: 0.3 + Math.sin(i * 1.2) * 0.3,
    })
  }
  return lines
})

// Data points for abstract visualization
const dataPoints = computed(() => {
  const points = []
  for (let i = 0; i < 24; i++) {
    const seed = Math.sin(i * 12.9898) * 43758.5453
    const random = seed - Math.floor(seed)
    points.push({
      cx: 20 + (i % 6) * 28,
      cy: 20 + Math.floor(i / 6) * 28,
      r: 2 + random * 4,
      opacity: 0.2 + random * 0.6,
    })
  }
  return points
})
</script>

<template>
  <div class="lab-page">
    <!-- Header -->
    <header class="lab-header">
      <nav class="lab-nav">
        <NuxtLink to="/lab" class="lab-back">&larr; Styles</NuxtLink>
        <span class="lab-title">{{ styleName }}</span>
      </nav>
    </header>

    <!-- Hero Section : Content LEFT / Illustration RIGHT -->
    <section class="lab-section lab-hero">
      <div class="lab-container lab-split">
        <div class="lab-split__content">
          <p class="lab-tagline">Freelance Front-end · Lille</p>
          <h1 class="lab-heading-xl">
            Interfaces web performantes
          </h1>
          <p class="lab-body-lg">
            Des sites accessibles, rapides et maintenables.
            Une approche technique au service du design.
          </p>
          <div class="lab-cta-group">
            <button class="lab-btn lab-btn-primary">Discutons</button>
            <button class="lab-btn lab-btn-secondary">En savoir plus</button>
          </div>
        </div>
        <div class="lab-split__visual">
          <!-- Oscilloscope style visualization -->
          <svg viewBox="0 0 300 150" class="lab-oscilloscope" aria-hidden="true">
            <!-- Grid background -->
            <defs>
              <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.15" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <!-- Center line -->
            <line x1="0" y1="75" x2="300" y2="75" stroke="currentColor" stroke-width="0.5" opacity="0.3" />
            <!-- Wave signal -->
            <path
              :d="oscilloscopePoints"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              class="lab-wave"
            />
            <!-- Glow effect -->
            <path
              :d="oscilloscopePoints"
              fill="none"
              stroke="currentColor"
              stroke-width="4"
              stroke-linecap="round"
              opacity="0.3"
              class="lab-wave"
            />
          </svg>
        </div>
      </div>
    </section>

    <!-- Section Approche : Illustration LEFT / Content RIGHT -->
    <section class="lab-section lab-approach">
      <div class="lab-container lab-split lab-split--reverse">
        <div class="lab-split__content">
          <h2 class="lab-heading-lg">Approche</h2>
          <p class="lab-body">
            Une méthodologie rigoureuse inspirée des standards du web.
            Accessibilité, performance et maintenabilité au coeur de chaque décision.
          </p>
          <p class="lab-body">
            Collaboration étroite avec designers et équipes produit pour des
            interfaces qui durent.
          </p>
        </div>
        <div class="lab-split__visual">
          <!-- Radar/scope visualization -->
          <svg viewBox="0 0 120 120" class="lab-radar" aria-hidden="true">
            <!-- Circles -->
            <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.2" />
            <circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.15" />
            <circle cx="60" cy="60" r="20" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.1" />
            <!-- Radial lines -->
            <line
              v-for="(line, i) in radarLines"
              :key="i"
              x1="60"
              y1="60"
              :x2="line.x2"
              :y2="line.y2"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              :opacity="line.opacity"
            />
            <!-- Center dot -->
            <circle cx="60" cy="60" r="3" fill="currentColor" opacity="0.8" />
          </svg>
        </div>
      </div>
    </section>

    <!-- Cards Section -->
    <section class="lab-section lab-cards-section">
      <div class="lab-container">
        <h2 class="lab-heading-lg">Services</h2>
        <div class="lab-cards-grid">
          <article class="lab-card">
            <div class="lab-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 class="lab-card-title">Mission longue</h3>
            <p class="lab-card-description">
              Intégration continue dans vos équipes produit. Renfort technique sur plusieurs mois.
            </p>
          </article>

          <article class="lab-card">
            <div class="lab-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <h3 class="lab-card-title">Consulting</h3>
            <p class="lab-card-description">
              Audits techniques, conseils en architecture front-end et formations sur mesure.
            </p>
          </article>

          <article class="lab-card">
            <div class="lab-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>
            <h3 class="lab-card-title">Forfait</h3>
            <p class="lab-card-description">
              Projets complets avec périmètre défini. Du prototype à la mise en production.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Section Data : Content LEFT / Illustration RIGHT -->
    <section class="lab-section lab-data-section">
      <div class="lab-container lab-split">
        <div class="lab-split__content">
          <h2 class="lab-heading-lg">Métriques</h2>
          <p class="lab-body">
            Chaque projet est mesuré. Core Web Vitals, accessibilité WCAG,
            couverture de tests. Des données concrètes pour des décisions éclairées.
          </p>
          <ul class="lab-metrics">
            <li><span class="lab-metric-value">100</span> Score Lighthouse cible</li>
            <li><span class="lab-metric-value">AAA</span> Niveau accessibilité</li>
            <li><span class="lab-metric-value">&lt;1s</span> Time to Interactive</li>
          </ul>
        </div>
        <div class="lab-split__visual">
          <!-- Abstract data points -->
          <svg viewBox="0 0 180 120" class="lab-datapoints" aria-hidden="true">
            <circle
              v-for="(point, i) in dataPoints"
              :key="i"
              :cx="point.cx"
              :cy="point.cy"
              :r="point.r"
              fill="currentColor"
              :opacity="point.opacity"
            />
          </svg>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="lab-footer">
      <div class="lab-container">
        <p class="lab-footer-text">Style: {{ styleName }}</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* ============================================
   STYLE: SCIENTIFIC-RETRO
   Atomic Age inspired - Original interpretation
   Typo: Grotesque retro (Space Grotesk)
   ============================================ */

/* -- Variables -- */
.lab-page {
  /* Couleurs - basées sur palette principale */
  --color-bg: #0D0D0D;
  --color-surface: #161616;
  --color-text: #F5F5F3;
  --color-muted: #888;
  --color-accent: #FF7A50;           /* Orange principal (dark mode) */
  --color-accent-hover: #FF8B66;
  --color-secondary: #7DCEA0;        /* Vert secondaire (dark mode) */
  --color-tertiary: #C9A87C;         /* Ambre/or - nouveau, différent d'Interface Craft */
  --color-border: #2A2A2A;

  /* Typo - Grotesque rétro */
  --font-display: 'Space Grotesk', 'Work Sans', system-ui, sans-serif;
  --font-body: 'Space Grotesk', 'Work Sans', system-ui, sans-serif;
  --font-mono: 'Space Mono', ui-monospace, monospace;
}

/* -- Base -- */
.lab-page {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body);
  min-height: 100vh;
  line-height: 1.6;
}

/* -- Layout -- */
.lab-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem;
}

.lab-section {
  padding: 5rem 0;
}

/* -- Split Layout -- */
.lab-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.lab-split--reverse .lab-split__content {
  order: 2;
}

.lab-split--reverse .lab-split__visual {
  order: 1;
}

@media (max-width: 768px) {
  .lab-split {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .lab-split--reverse .lab-split__content,
  .lab-split--reverse .lab-split__visual {
    order: unset;
  }

  .lab-split__visual {
    order: -1;
  }
}

/* -- Header -- */
.lab-header {
  border-bottom: 1px solid var(--color-border);
}

.lab-nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem 2rem;
  max-width: 1100px;
  margin: 0 auto;
}

.lab-back {
  color: var(--color-muted);
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s;
}

.lab-back:hover {
  color: var(--color-text);
}

.lab-title {
  font-size: 0.8125rem;
  color: var(--color-muted);
  font-family: var(--font-mono);
  letter-spacing: 0.02em;
}

/* -- Hero -- */
.lab-hero {
  padding: 6rem 0 5rem;
  border-bottom: 1px solid var(--color-border);
}

/* -- Typography -- */
.lab-heading-xl {
  font-size: clamp(2rem, 5vw, 3.25rem);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 1.25rem;
}

.lab-heading-lg {
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  margin: 0 0 1.5rem;
}

.lab-tagline {
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-accent);
  margin: 0 0 1rem;
  font-family: var(--font-mono);
}

.lab-body-lg {
  font-size: 1.125rem;
  color: var(--color-muted);
  margin: 0 0 2rem;
  line-height: 1.7;
}

.lab-body {
  font-size: 1rem;
  color: var(--color-muted);
  margin: 0 0 1.25rem;
  line-height: 1.7;
}

/* -- Visualizations -- */
.lab-split__visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.lab-oscilloscope {
  width: 100%;
  max-width: 320px;
  color: var(--color-accent);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.lab-radar {
  width: 160px;
  height: 160px;
  color: var(--color-accent);
}

.lab-datapoints {
  width: 100%;
  max-width: 200px;
  color: var(--color-accent);
}

/* -- Buttons -- */
.lab-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 4px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}

.lab-btn-primary {
  background: var(--color-accent);
  color: #000;
  border-color: var(--color-accent);
}

.lab-btn-primary:hover {
  background: var(--color-accent-hover);
}

.lab-btn-secondary {
  background: transparent;
  color: var(--color-text);
  border-color: var(--color-border);
}

.lab-btn-secondary:hover {
  border-color: var(--color-muted);
}

.lab-cta-group {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

/* -- Cards Section -- */
.lab-cards-section {
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.lab-cards-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

.lab-card {
  padding: 2rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  transition: border-color 0.2s;
}

.lab-card:hover {
  border-color: var(--color-muted);
}

.lab-card-icon {
  width: 40px;
  height: 40px;
  margin-bottom: 1.25rem;
  color: var(--color-accent);
}

.lab-card-icon svg {
  width: 100%;
  height: 100%;
}

.lab-card-title {
  font-size: 1.0625rem;
  font-weight: 500;
  margin: 0 0 0.5rem;
}

.lab-card-description {
  font-size: 0.9375rem;
  color: var(--color-muted);
  margin: 0;
  line-height: 1.6;
}

/* -- Metrics -- */
.lab-metrics {
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.lab-metrics li {
  font-size: 0.9375rem;
  color: var(--color-muted);
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.lab-metric-value {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-accent);
  background: var(--color-surface);
  padding: 0.25rem 0.5rem;
  border-radius: 2px;
  min-width: 3.5rem;
  text-align: center;
}

/* -- Data Section -- */
.lab-data-section {
  border-bottom: 1px solid var(--color-border);
}

/* -- Footer -- */
.lab-footer {
  padding: 2rem 0;
  text-align: center;
}

.lab-footer-text {
  font-size: 0.75rem;
  color: var(--color-muted);
  margin: 0;
  font-family: var(--font-mono);
}
</style>