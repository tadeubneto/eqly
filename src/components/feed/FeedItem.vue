<script setup lang="ts">
import { ref } from 'vue'
import type { Activity } from '@/types/activity'

const { activity } = defineProps<{
  activity: Activity
}>()

const submitComment = () => {
  if (!commentText.value.trim()) return

  emit('add-comment', {
    id: activity.id,
    text: commentText.value,
  })

  commentText.value = ''
}

const emit = defineEmits<{
  (e: 'toggle-like', id: number): void
  (e: 'add-comment', payload: { id: number; text: string }): void
}>()

const commentText = ref('')
</script>

<template>
  <div class="item">
    <strong>{{ activity.user }}</strong>
    <p>{{ activity.description }}</p>

    <div class="actions">
      <button @click="emit('toggle-like', activity.id)">❤️ {{ activity.likes }}</button>
    </div>

    <div class="comments">
      <div v-for="c in activity.comments" :key="c.id">
        <strong>{{ c.user }}:</strong> {{ c.text }}
      </div>

      <input v-model="commentText" placeholder="Comentar..." />
      <button @click="submitComment">Enviar</button>
    </div>
  </div>
</template>

<style scoped>
.item {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px;
  border-radius: 8px;
  box-shadow:
    0 4px 8px 0 rgba(194, 194, 194, 0.7),
    0 6px 20px 0 rgba(194, 194, 194, 0.19);
}
</style>
