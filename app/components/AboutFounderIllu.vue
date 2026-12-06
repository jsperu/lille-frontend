<script setup lang="ts">
// Avatar Founder en WebP sur fond vert
</script>

<template>
  <div class="avatar-container">
    <div class="avatar-blob">
      <img
        src="/avatar-founder.webp"
        alt="Jean-Sébastien Peru"
        width="240"
        height="240"
        loading="lazy"
        decoding="async"
        class="avatar-image"
      >
    </div>
  </div>
</template>

<style scoped>
.avatar-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-blob {
  width: 10rem;
  height: 10rem;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-blob::before {
  content: '';
  position: absolute;
  inset: 0;
  background: #7DCEA0;
  border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
  z-index: 0;
}

.avatar-image {
  position: relative;
  z-index: 1;
  width: 75%;
  height: 75%;
  object-fit: contain;
  object-position: center;
}
</style>
