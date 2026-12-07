<script setup lang="ts">
// Illustration "Conseil & Audit" - Style hand-drawn
// Concept : Ampoule avec éléments d'analyse
</script>

<template>
  <div class="illustration-container">
    <svg viewBox="0 0 200 200" class="illustration-svg" aria-hidden="true" focusable="false">
      <!-- Ampoule - verre -->
      <path
        d="M100 35
           C 125 35, 145 55, 145 80
           C 145 100, 130 115, 120 125
           L 120 140
           C 120 145, 115 148, 100 148
           C 85 148, 80 145, 80 140
           L 80 125
           C 70 115, 55 100, 55 80
           C 55 55, 75 35, 100 35 Z"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      <!-- Filament intérieur -->
      <path
        d="M85 110
           C 85 100, 90 90, 95 85
           L 95 70
           M 105 70
           L 105 85
           C 110 90, 115 100, 115 110"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2"
        stroke-linecap="round"
      />

      <!-- Base de l'ampoule (vis) -->
      <path
        d="M82 142 L 118 142"
        stroke="#1A1A1A"
        stroke-width="2"
        stroke-linecap="round"
      />
      <path
        d="M84 148 L 116 148"
        stroke="#1A1A1A"
        stroke-width="2"
        stroke-linecap="round"
      />
      <path
        d="M86 154 L 114 154"
        stroke="#1A1A1A"
        stroke-width="2"
        stroke-linecap="round"
      />

      <!-- Rays/éclats autour de l'ampoule -->
      <line
        x1="100"
        y1="20"
        x2="100"
        y2="28"
        stroke="#F5F5F3"
        stroke-width="3"
        stroke-linecap="round"
      />
      <line
        x1="70"
        y1="30"
        x2="75"
        y2="37"
        stroke="#F5F5F3"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <line
        x1="130"
        y1="30"
        x2="125"
        y2="37"
        stroke="#F5F5F3"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <line
        x1="45"
        y1="55"
        x2="52"
        y2="60"
        stroke="#F5F5F3"
        stroke-width="2"
        stroke-linecap="round"
      />
      <line
        x1="155"
        y1="55"
        x2="148"
        y2="60"
        stroke="#F5F5F3"
        stroke-width="2"
        stroke-linecap="round"
      />

      <!-- Éléments d'analyse - cercles concentriques -->
      <circle
        cx="50"
        cy="130"
        r="12"
        fill="none"
        stroke="#F5F5F3"
        stroke-width="2"
        opacity="0.8"
      />
      <circle cx="50" cy="130" r="6" fill="#F5F5F3" opacity="0.6" />

      <!-- Élément graphique -->
      <path
        d="M155 115 L 150 130 L 145 125 L 140 135"
        stroke="#F5F5F3"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        opacity="0.9"
      />

      <!-- Points décoratifs -->
      <circle cx="165" cy="165" r="5" fill="#F5F5F3" opacity="0.85" />
      <circle cx="35" cy="100" r="4" fill="#F5F5F3" opacity="0.85" />
      <circle cx="160" cy="90" r="3" fill="#F5F5F3" opacity="0.85" />

      <!-- Petite loupe/élément recherche -->
      <circle
        cx="155"
        cy="155"
        r="8"
        fill="none"
        stroke="#F5F5F3"
        stroke-width="2"
        opacity="0.7"
      />
      <line
        x1="161"
        y1="161"
        x2="168"
        y2="168"
        stroke="#F5F5F3"
        stroke-width="2"
        stroke-linecap="round"
        opacity="0.7"
      />
    </svg>
  </div>
</template>

<style scoped>
.illustration-container {
  margin: 0 auto;
}

.illustration-svg {
  width: 100%;
  height: 100%;
  display: block;
  background: #6b8cae;
  border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
}
</style>
