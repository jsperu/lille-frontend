<script setup lang="ts">
const props = defineProps<{
  until: string
}>()

const isVisible = new Date() < new Date(props.until)
</script>

<template>
  <slot v-if="isVisible" />
</template>