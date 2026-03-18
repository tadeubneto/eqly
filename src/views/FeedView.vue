<script setup lang="ts">
import { ref } from 'vue'
import FeedList from '@/components/feed/FeedList.vue'
import type { Activity } from '@/types/activity'

const activities = ref<Activity[]>([
  {
    id: 1,
    user: 'Maria Silva',
    type: 'XP Ganho',
    description: 'Completou um treino...',
    xp: 50,
    time: 'Há 5 minutos',
    liked: false,
    likes: 3,
    comments: [{ id: 1, user: 'João', text: 'Top!' }],
  },
  {
    id: 2,
    user: 'João Silva',
    type: 'XP Ganho',
    description: 'Completou um treino...',
    xp: 150,
    time: 'Há 15 minutos',
    liked: true,
    likes: 7,
    comments: [{ id: 1, user: 'Tadeu', text: 'Top!' }],
  },
])

const toggleLike = (id: number) => {
  const item = activities.value.find((a) => a.id === id)
  if (!item) return

  item.liked = !item.liked
  item.likes += item.liked ? 1 : -1
}

const addComment = ({ id, text }: { id: number; text: string }) => {
  const item = activities.value.find((a) => a.id === id)
  if (!item) return

  item.comments.push({
    id: Date.now(),
    user: 'Você',
    text,
  })
}
</script>

<template>
  <div class="feed">
    <h2 class="title">Feed de Atividades</h2>

    <FeedList :activities="activities" @toggle-like="toggleLike" @add-comment="addComment" />
  </div>
</template>
