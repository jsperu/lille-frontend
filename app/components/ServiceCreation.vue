<script setup lang="ts">
// Illustration "Services à la carte" - Style hand-drawn
// Concept : Menu/liste avec options sélectionnables (choix, customization)
</script>

<template>
  <div class="illustration-container">
    <svg viewBox="0 0 200 200" class="illustration-svg" aria-hidden="true" focusable="false">
      <!-- Fond blob -->
      <rect x="10" y="10" width="180" height="180" rx="20" fill="#FF7A50" />
      
      <!-- Menu / Liste principale -->
      <rect x="45" y="50" width="110" height="100" rx="5" fill="none" stroke="#1A1A1A" stroke-width="2.5" />
      
      <!-- En-tête menu -->
      <line x1="50" y1="70" x2="150" y2="70" stroke="#1A1A1A" stroke-width="2" />
      
      <!-- Ligne 1 - item menu -->
      <rect x="55" y="82" width="12" height="12" rx="2" fill="none" stroke="#1A1A1A" stroke-width="2" />
      <line x1="75" y1="88" x2="130" y2="88" stroke="#1A1A1A" stroke-width="2" />
      
      <!-- Ligne 2 - item menu -->
      <rect x="55" y="105" width="12" height="12" rx="2" fill="none" stroke="#1A1A1A" stroke-width="2" />
      <line x1="75" y1="111" x2="145" y2="111" stroke="#1A1A1A" stroke-width="2" />
      
      <!-- Ligne 3 - item menu -->
      <rect x="55" y="128" width="12" height="12" rx="2" fill="none" stroke="#1A1A1A" stroke-width="2" />
      <line x1="75" y1="134" x2="120" y2="134" stroke="#1A1A1A" stroke-width="2" />
      
      <!-- Poinçon/ticket en haut -->
      <circle cx="100" cy="40" r="8" fill="none" stroke="#1A1A1A" stroke-width="2" />
      
      <!-- Trous de perforation -->
      <circle cx="55" cy="55" r="3" fill="#1A1A1A" />
      <circle cx="145" cy="55" r="3" fill="#1A1A1A" />
      
      <!-- Éléments flottants décoratifs -->
      <!-- Étoile principale -->
      <path d="M35 45 L 37 52 L 42 52 L 38 55 L 40 60 L 35 57 L 30 60 L 32 55 L 28 52 L 33 52 Z" fill="#F5F5F3" />
      
      <!-- Deuxième étoile -->
      <path d="M170 45 L 172 52 L 177 52 L 173 55 L 175 60 L 170 57 L 165 60 L 167 55 L 163 52 L 168 52 Z" fill="#F5F5F3" />
      
      <!-- Cercles -->
      <circle cx="160" cy="90" r="5" fill="#F5F5F3" />
      <circle cx="40" cy="120" r="4" fill="#F5F5F3" />
      <circle cx="165" cy="165" r="6" fill="#F5F5F3" />
      
      <!-- Petit élément "check" -->
      <path d="M45 165 L 50 170 L 58 160" fill="none" stroke="#F5F5F3" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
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
  background: #FF7A50;
  border-radius: 50% 60% 60% 30% / 40% 60% 50% 50%;
}
</style>
