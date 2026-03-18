<script setup lang="ts">
import FeedItem from './FeedItem.vue'
import type { Activity } from '@/types/activity'

defineProps<{
  activities: Activity[]
}>()

const emit = defineEmits<{
  (e: 'toggle-like', id: number): void
  (e: 'add-comment', payload: { id: number; text: string }): void
}>()
</script>

<template>
  <div class="list">
    <FeedItem
      v-for="item in activities"
      :key="item.id"
      :activity="item"
      @toggle-like="emit('toggle-like', $event)"
      @add-comment="emit('add-comment', $event)"
    />
  </div>
</template>

<style scoped>
.list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 15px;
  max-height: 100vh;
}
</style>
