<script setup lang="ts">
defineProps<{
  comments: { id: number; text: string }[]
}>()
</script>

<template>
  <div>
    <p v-for="c in comments" :key="c.id">💬 {{ c.text }}</p>
  </div>
</template>
