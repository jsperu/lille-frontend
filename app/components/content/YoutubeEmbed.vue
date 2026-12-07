<script setup lang="ts">
const props = withDefaults(defineProps<{
  id: string
  title?: string
  poster?: string
}>(), {
  title: 'Vidéo YouTube',
  poster: undefined,
})

const isLoaded = ref(false)

const embedUrl = computed(
  () => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(props.id)}?autoplay=1&rel=0`,
)
</script>

<template>
  <div class="youtube-facade not-prose">
    <iframe
      v-if="isLoaded"
      :src="embedUrl"
      :title="title"
      width="560"
      height="315"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
      class="youtube-facade__iframe"
    />
    <button
      v-else
      type="button"
      class="youtube-facade__trigger"
      :aria-label="`Lire la vidéo YouTube : ${title}`"
      @click="isLoaded = true"
    >
      <img
        v-if="poster"
        :src="poster"
        :alt="title"
        width="1280"
        height="720"
        loading="lazy"
        decoding="async"
        class="youtube-facade__poster"
      >
      <span class="youtube-facade__scrim" aria-hidden="true" />
      <span class="youtube-facade__play" aria-hidden="true">
        <svg viewBox="0 0 68 48" width="68" height="48" focusable="false">
          <path
            class="youtube-facade__play-bg"
            d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
          />
          <path fill="#fff" d="M45 24 27 14v20" />
        </svg>
      </span>
      <span class="youtube-facade__caption">
        {{ title }} · Cliquer pour charger YouTube
      </span>
    </button>
  </div>
</template>

<style scoped>
.youtube-facade {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin: 1.5rem 0;
  border-radius: 0.75rem;
  overflow: hidden;
  background: #111;
}

.youtube-facade__iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.youtube-facade__trigger {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: radial-gradient(circle at center, #262626 0%, #111 100%);
  cursor: pointer;
  text-align: left;
}

.youtube-facade__trigger:focus-visible {
  outline: 3px solid var(--color-primary, #ff6b3d);
  outline-offset: -3px;
}

.youtube-facade__poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  margin: 0;
}

.youtube-facade__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.6) 100%);
  transition: background 0.2s ease;
}

.youtube-facade__trigger:hover .youtube-facade__scrim {
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.45) 100%);
}

.youtube-facade__play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  transition: transform 0.2s ease;
}

.youtube-facade__play-bg {
  fill: rgba(23, 23, 23, 0.85);
  transition: fill 0.2s ease;
}

.youtube-facade__trigger:hover .youtube-facade__play {
  transform: translate(-50%, -50%) scale(1.06);
}

.youtube-facade__trigger:hover .youtube-facade__play-bg {
  fill: #ff0000;
}

.youtube-facade__caption {
  position: absolute;
  left: 1rem;
  right: 1rem;
  bottom: 0.75rem;
  color: #fff;
  font-size: 0.875rem;
  font-weight: 500;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
}

@media (prefers-reduced-motion: reduce) {
  .youtube-facade__scrim,
  .youtube-facade__play,
  .youtube-facade__play-bg {
    transition: none;
  }
}
</style>
