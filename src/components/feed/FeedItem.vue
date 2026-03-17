<template>
  <BaseCard>
    <div class="post">
      <strong>{{ post.author }}</strong>
      <p>{{ post.content }}</p>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'

defineProps<{
  post: {
    id: number
    author: string
    content: string
  }
}>()
</script>

<style scoped>
.post {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>