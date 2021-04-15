<template>
  <Header />
  <router-view />
</template>

<script setup>
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
</script>

<style lang="scss">
@import "./src/assets/sass/style";
@import "./src/assets/sass/base/typo";
@import "./src/assets/sass/components/buttons";
</style>