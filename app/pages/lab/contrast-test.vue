<script setup lang="ts">
useHead({
  title: 'Lab: Contrast Test',
})

// Couleurs à tester
const colors = ref([
  // ✅ Couleurs claires - devraient PASSER
  { name: 'Beige/Vert proposé', bg: 'rgb(228, 232, 200)', hex: '#E4E8C8', expected: 'pass' },
  { name: 'Beige Funtown', bg: '#F5F5F3', hex: '#F5F5F3', expected: 'pass' },
  { name: 'Vert clair', bg: '#E8F5E9', hex: '#E8F5E9', expected: 'pass' },
  { name: 'Bleu ciel', bg: '#E3F2FD', hex: '#E3F2FD', expected: 'pass' },
  { name: 'Violet lavande', bg: '#F3E5F5', hex: '#F3E5F5', expected: 'pass' },
  { name: 'Rose poudré', bg: '#FCE4EC', hex: '#FCE4EC', expected: 'pass' },

  // ❌ Couleurs problématiques - devraient ÉCHOUER
  { name: '⚠️ Jaune vif (mauvais)', bg: '#FFFF00', hex: '#FFFF00', expected: 'fail' },
  { name: '⚠️ Gris moyen (mauvais)', bg: '#888888', hex: '#888888', expected: 'fail' },
  { name: '⚠️ Gris foncé (mauvais)', bg: '#666666', hex: '#666666', expected: 'fail' },
  { name: '⚠️ Bleu foncé (mauvais)', bg: '#2C3E50', hex: '#2C3E50', expected: 'fail' },
  { name: '⚠️ Orange vif (limite)', bg: '#FFA500', hex: '#FFA500', expected: 'borderline' },
])

// Fonction pour calculer la luminance relative
function getLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

// Fonction pour calculer le ratio de contraste
function getContrastRatio(bg: string): number {
  // Parser RGB ou HEX
  let r, g, b
  if (bg.startsWith('rgb')) {
    const matches = bg.match(/\d+/g)
    if (!matches) return 0
    ;[r, g, b] = matches.map(Number)
  } else {
    const hex = bg.replace('#', '')
    r = parseInt(hex.substring(0, 2), 16)
    g = parseInt(hex.substring(2, 4), 16)
    b = parseInt(hex.substring(4, 6), 16)
  }

  const bgLuminance = getLuminance(r, g, b)
  const blackLuminance = 0 // Noir = 0

  const lighter = Math.max(bgLuminance, blackLuminance)
  const darker = Math.min(bgLuminance, blackLuminance)

  return (lighter + 0.05) / (darker + 0.05)
}

// Fonction pour obtenir le niveau WCAG
function getWCAGLevel(ratio: number): { aa: boolean, aaa: boolean, aaLarge: boolean, aaaLarge: boolean } {
  return {
    aa: ratio >= 4.5,
    aaa: ratio >= 7,
    aaLarge: ratio >= 3,
    aaaLarge: ratio >= 4.5,
  }
}

// Calculer les ratios pour chaque couleur
const colorTests = computed(() => {
  return colors.value.map(color => {
    const ratio = getContrastRatio(color.bg)
    const wcag = getWCAGLevel(ratio)

    // Déterminer si le fond est trop sombre (pour afficher texte blanc pour lisibilité)
    let r, g, b
    if (color.bg.startsWith('rgb')) {
      const matches = color.bg.match(/\d+/g)
      if (!matches) return { ...color, ratio: '0', wcag, isDark: false }
      ;[r, g, b] = matches.map(Number)
    } else {
      const hex = color.bg.replace('#', '')
      r = parseInt(hex.substring(0, 2), 16)
      g = parseInt(hex.substring(2, 4), 16)
      b = parseInt(hex.substring(4, 6), 16)
    }
    const luminance = getLuminance(r, g, b)
    const isDark = luminance < 0.5

    return {
      ...color,
      ratio: ratio.toFixed(2),
      wcag,
      isDark,
    }
  })
})
</script>

<template>
  <div class="contrast-test">
    <header class="test-header">
      <NuxtLink to="/lab" class="test-back">&larr; Lab</NuxtLink>
      <h1 class="test-title">Contrast Test - Noir sur fonds colorés</h1>
    </header>

    <main class="test-content">
      <div class="test-intro">
        <p>Test d'accessibilité des fonds colorés avec texte noir.</p>
        <p class="test-note">
          <strong>Standards WCAG :</strong><br>
          • AA texte normal : 4.5:1 minimum<br>
          • AAA texte normal : 7:1 minimum<br>
          • AA texte large (&gt;18pt) : 3:1 minimum<br>
          • AAA texte large : 4.5:1 minimum
        </p>
      </div>

      <div class="test-grid">
        <article
          v-for="test in colorTests"
          :key="test.name"
          class="test-card"
          :class="{ 'test-card--dark': test.isDark }"
          :style="{ backgroundColor: test.bg }"
        >
          <div class="test-card-header">
            <h2 class="test-card-title">{{ test.name }}</h2>
            <code class="test-card-code">{{ test.hex }}</code>
          </div>

          <div class="test-sample">
            <div class="test-sample-box">
              <p class="test-sample-note">Texte NOIR (test réel) :</p>
              <p class="test-sample-normal test-sample--black">
                Texte normal (16px) - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Vivamus luctus urna sed urna ultricies ac tempor dui sagittis.
              </p>
              <p class="test-sample-large test-sample--black">
                Texte large (24px) - Lorem ipsum dolor sit amet
              </p>
            </div>

            <div v-if="test.isDark" class="test-sample-box test-sample-box--readable">
              <p class="test-sample-note">Pour lisibilité (texte blanc) :</p>
              <p class="test-sample-normal">
                Ce fond est trop sombre. Le texte noir dessus serait illisible (ratio {{ test.ratio }}:1).
              </p>
            </div>
          </div>

          <div class="test-metrics">
            <div class="test-metric-ratio">
              <span class="test-metric-label">Ratio de contraste :</span>
              <span class="test-metric-value">{{ test.ratio }}:1</span>
            </div>

            <div class="test-metric-badges">
              <span
                class="test-badge"
                :class="{ 'test-badge--pass': test.wcag.aa, 'test-badge--fail': !test.wcag.aa }"
              >
                AA
              </span>
              <span
                class="test-badge"
                :class="{ 'test-badge--pass': test.wcag.aaa, 'test-badge--fail': !test.wcag.aaa }"
              >
                AAA
              </span>
              <span
                class="test-badge test-badge--small"
                :class="{ 'test-badge--pass': test.wcag.aaLarge, 'test-badge--fail': !test.wcag.aaLarge }"
              >
                AA Large
              </span>
              <span
                class="test-badge test-badge--small"
                :class="{ 'test-badge--pass': test.wcag.aaaLarge, 'test-badge--fail': !test.wcag.aaaLarge }"
              >
                AAA Large
              </span>
            </div>
          </div>
        </article>
      </div>
    </main>
  </div>
</template>

<style scoped>
.contrast-test {
  min-height: 100vh;
  background: #0a0a0a;
  color: #fafafa;
  font-family: system-ui, -apple-system, sans-serif;
  padding: 2rem;
}

.test-header {
  max-width: 1200px;
  margin: 0 auto 3rem;
}

.test-back {
  display: inline-block;
  margin-bottom: 1rem;
  color: #888;
  text-decoration: none;
  font-size: 0.875rem;
}

.test-back:hover {
  color: #fff;
}

.test-title {
  font-size: 2rem;
  font-weight: 600;
  margin: 0;
}

.test-content {
  max-width: 1200px;
  margin: 0 auto;
}

.test-intro {
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #151515;
  border-radius: 8px;
  border: 1px solid #222;
}

.test-intro p {
  margin: 0 0 1rem;
  color: #ccc;
}

.test-note {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #888;
  margin: 0;
}

.test-grid {
  display: grid;
  gap: 2rem;
  grid-template-columns: 1fr;
}

.test-card {
  padding: 2rem;
  border-radius: 8px;
  border: 2px solid #1A1A1A;
  color: #1A1A1A;
}

.test-card--dark {
  border-color: #fff;
  color: #fff;
}

.test-card-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid rgba(26, 26, 26, 0.2);
}

.test-card-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
}

.test-card-code {
  font-family: ui-monospace, monospace;
  font-size: 0.875rem;
  background: rgba(26, 26, 26, 0.1);
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

.test-sample {
  margin-bottom: 1.5rem;
}

.test-sample-box {
  margin-bottom: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
}

.test-sample-box--readable {
  background: rgba(0, 0, 0, 0.1);
}

.test-sample-note {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 0.5rem;
  opacity: 0.7;
  font-weight: 600;
}

.test-sample-normal {
  font-size: 16px;
  line-height: 1.6;
  margin: 0 0 1rem;
}

.test-sample-large {
  font-size: 24px;
  font-weight: 500;
  line-height: 1.4;
  margin: 0;
}

.test-sample--black {
  color: #1A1A1A !important;
}

.test-metrics {
  padding-top: 1rem;
  border-top: 2px solid rgba(26, 26, 26, 0.2);
}

.test-metric-ratio {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1rem;
}

.test-metric-label {
  font-weight: 500;
}

.test-metric-value {
  font-family: ui-monospace, monospace;
  font-size: 1.25rem;
  font-weight: 600;
}

.test-metric-badges {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.test-badge {
  padding: 0.375rem 0.75rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.test-badge--small {
  font-size: 0.6875rem;
  padding: 0.25rem 0.5rem;
}

.test-badge--pass {
  background: #059669;
  color: white;
}

.test-badge--fail {
  background: #DC2626;
  color: white;
}
</style>