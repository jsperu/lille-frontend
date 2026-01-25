<script setup lang="ts">
useHead({
  title: 'Lab - Styles',
})

const styles = [
  {
    slug: 'scientific-retro',
    name: 'Scientific Retro',
    description: 'Atomic Age, oscilloscope, waveforms - style Interface Craft',
    colors: ['#1A1A1A', '#F97316', '#0EA5E9'],
  },
]
</script>

<template>
  <div class="lab-index">
    <header class="lab-index-header">
      <NuxtLink to="/" class="lab-index-back">&larr; Site</NuxtLink>
      <h1 class="lab-index-title">Design Lab</h1>
      <p class="lab-index-subtitle">Explorer et comparer des styles visuels</p>
    </header>

    <main class="lab-index-content">
      <ul class="lab-styles-grid">
        <li v-for="style in styles" :key="style.slug" class="lab-style-item">
          <NuxtLink :to="`/lab/${style.slug}`" class="lab-style-card">
            <!-- Color preview -->
            <div class="lab-style-colors">
              <span
                v-for="(color, i) in style.colors"
                :key="i"
                class="lab-style-color"
                :style="{ backgroundColor: color }"
              />
            </div>

            <h2 class="lab-style-name">{{ style.name }}</h2>
            <p class="lab-style-description">{{ style.description }}</p>
          </NuxtLink>
        </li>
      </ul>
    </main>
  </div>
</template>

<style scoped>
.lab-index {
  min-height: 100vh;
  background: #0a0a0a;
  color: #fafafa;
  font-family: system-ui, -apple-system, sans-serif;
}

.lab-index-header {
  padding: 3rem 2rem;
  text-align: center;
  border-bottom: 1px solid #222;
}

.lab-index-back {
  display: inline-block;
  margin-bottom: 1rem;
  color: #888;
  text-decoration: none;
  font-size: 0.875rem;
}

.lab-index-back:hover {
  color: #fff;
}

.lab-index-title {
  font-size: 2rem;
  font-weight: 600;
  margin: 0 0 0.5rem;
  letter-spacing: -0.02em;
}

.lab-index-subtitle {
  color: #888;
  margin: 0;
}

.lab-index-content {
  max-width: 1000px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

.lab-styles-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

.lab-style-card {
  display: block;
  padding: 1.5rem;
  background: #151515;
  border: 1px solid #222;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s, transform 0.2s;
}

.lab-style-card:hover {
  border-color: #444;
  transform: translateY(-2px);
}

.lab-style-colors {
  display: flex;
  gap: 6px;
  margin-bottom: 1rem;
}

.lab-style-color {
  width: 24px;
  height: 24px;
  border-radius: 4px;
}

.lab-style-name {
  font-size: 1.125rem;
  font-weight: 500;
  margin: 0 0 0.5rem;
}

.lab-style-description {
  font-size: 0.875rem;
  color: #888;
  margin: 0;
  line-height: 1.5;
}
</style>