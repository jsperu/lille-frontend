<script setup lang="ts">
// Illustration Hero pour page About
// Concept : Créativité + Code + Design (plus grande et détaillée)
</script>

<template>
  <div class="illustration-container">
    <svg viewBox="0 0 400 400" class="illustration-svg" aria-hidden="true" focusable="false">
      <!-- Fond -->

      <!-- Grand écran central -->
      <rect
        x="100"
        y="80"
        width="200"
        height="140"
        rx="8"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="3"
      />

      <!-- Contenu écran - interface stylisée -->
      <line
        x1="120"
        y1="110"
        x2="280"
        y2="110"
        stroke="#1A1A1A"
        stroke-width="2"
        opacity="0.6"
      />
      <line
        x1="120"
        y1="130"
        x2="240"
        y2="130"
        stroke="#1A1A1A"
        stroke-width="2"
        opacity="0.4"
      />
      <line
        x1="120"
        y1="145"
        x2="260"
        y2="145"
        stroke="#1A1A1A"
        stroke-width="2"
        opacity="0.4"
      />

      <!-- Blocs de contenu sur l'écran -->
      <rect
        x="120"
        y="165"
        width="50"
        height="35"
        rx="4"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2"
      />
      <rect
        x="180"
        y="165"
        width="50"
        height="35"
        rx="4"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2"
      />
      <rect
        x="240"
        y="165"
        width="40"
        height="35"
        rx="4"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2"
      />

      <!-- Pied d'écran -->
      <path
        d="M180 220 L 180 250 L 150 270 M 220 220 L 220 250 L 250 270"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <line
        x1="140"
        y1="270"
        x2="260"
        y2="270"
        stroke="#1A1A1A"
        stroke-width="3"
        stroke-linecap="round"
      />

      <!-- Main qui dessine à gauche -->
      <path
        d="M60 200 L 80 180 L 85 185 L 75 195 L 85 205 L 70 220"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <!-- Doigts main gauche -->
      <path
        d="M80 180 L 85 175 M 85 185 L 90 180 M 75 195 L 80 190"
        stroke="#1A1A1A"
        stroke-width="2"
        stroke-linecap="round"
      />

      <!-- Main qui code à droite -->
      <path
        d="M340 200 L 320 180 L 315 185 L 325 195 L 315 205 L 330 220"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <!-- Doigts main droite -->
      <path
        d="M320 180 L 315 175 M 315 185 L 310 180 M 325 195 L 320 190"
        stroke="#1A1A1A"
        stroke-width="2"
        stroke-linecap="round"
      />

      <!-- Éléments créatifs flottants - Palette de couleurs -->
      <circle cx="60" cy="100" r="15" fill="#F5F5F3" opacity="0.9" />
      <circle cx="55" cy="95" r="5" fill="#1A1A1A" opacity="0.3" />
      <circle cx="65" cy="105" r="4" fill="#1A1A1A" opacity="0.2" />

      <!-- Règle/crayon créatif -->
      <rect
        x="320"
        y="90"
        width="50"
        height="12"
        rx="2"
        fill="#F5F5F3"
        opacity="0.9"
        transform="rotate(15 345 96)"
      />
      <polygon
        points="370,93 378,96 370,99"
        fill="#F5F5F3"
        opacity="0.9"
        transform="rotate(15 345 96)"
      />

      <!-- Étoiles brillantes -->
      <path
        d="M50 300 L 54 312 L 66 312 L 56 320 L 60 332 L 50 324 L 40 332 L 44 320 L 34 312 L 46 312 Z"
        fill="#F5F5F3"
        opacity="0.95"
      />
      <path
        d="M350 310 L 353 319 L 362 319 L 355 325 L 358 334 L 350 328 L 342 334 L 345 325 L 338 319 L 347 319 Z"
        fill="#F5F5F3"
        opacity="0.9"
      />

      <!-- Géométrie / Formes -->
      <polygon
        points="200,50 210,75 235,75 215,90 222,115 200,100 178,115 185,90 165,75 190,75"
        fill="#F5F5F3"
        opacity="0.85"
      />

      <!-- Cercles décoratifs -->
      <circle cx="80" cy="320" r="8" fill="#F5F5F3" opacity="0.8" />
      <circle cx="340" cy="280" r="10" fill="#F5F5F3" opacity="0.85" />
      <circle cx="90" cy="140" r="6" fill="#F5F5F3" opacity="0.7" />
      <circle cx="320" cy="150" r="7" fill="#F5F5F3" opacity="0.75" />

      <!-- Petits points -->
      <circle cx="40" cy="250" r="4" fill="#F5F5F3" opacity="0.7" />
      <circle cx="370" cy="240" r="5" fill="#F5F5F3" opacity="0.7" />
      <circle cx="380" cy="160" r="3" fill="#F5F5F3" opacity="0.6" />

      <!-- Élément code {} -->
      <path
        d="M260 320 L 250 335 L 260 350"
        fill="none"
        stroke="#F5F5F3"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.9"
      />
      <path
        d="M300 320 L 310 335 L 300 350"
        fill="none"
        stroke="#F5F5F3"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.9"
      />
      <line
        x1="275"
        y1="345"
        x2="285"
        y2="325"
        stroke="#F5F5F3"
        stroke-width="2.5"
        stroke-linecap="round"
        opacity="0.9"
      />
    </svg>
  </div>
</template>

<style scoped>
.illustration-container {
  width: 100%;
  height: 100%;
}

.illustration-svg {
  width: 100%;
  height: 100%;
  display: block;
  background: #6B8CAE;
  border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
}
</style>
