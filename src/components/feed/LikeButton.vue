<script setup lang="ts">
defineProps<{
  liked: boolean
  likes: number
}>()

const emit = defineEmits<{
  (e: 'toggle-like'): void
}>()
</script>

<template>
  <button @click="emit('toggle-like')">
    {{ liked ? '💙 Curtido' : '🤍 Curtir' }} ({{ likes }})
  </button>
</template>
