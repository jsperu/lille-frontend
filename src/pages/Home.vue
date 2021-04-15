<template>
  <Hero />
  <Skills />
  <section class="page portfolio" data-speed="3" data-type="background" />
  <Experience />
  <Divers />
</template>

<script setup>
import Hero from '../components/Hero.vue'
import Skills from '../components/Skills.vue'
import Experience from '../components/Experience.vue'
import Divers from '../components/Divers.vue'
</script>

<style lang="scss">
@import "./src/assets/sass/components/portfolio";
</style>