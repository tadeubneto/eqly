<script setup lang="ts">
import { ref } from 'vue'
import type { Activity } from '@/types/activity'

const props = defineProps<{
  activity: Activity
}>()

const emit = defineEmits<{
  (e: 'toggle-like', id: number): void
  (e: 'add-comment', payload: { id: number; text: string }): void
}>()

const showComments = ref(false)
const newComment = ref('')

const toggleComments = () => {
  showComments.value = !showComments.value
}

const submitComment = () => {
  if (!newComment.value.trim()) return

  emit('add-comment', {
    id: props.activity.id,
    text: newComment.value,
  })

  newComment.value = ''
}
</script>

<template>
  <div class="card">
    <div class="icon"></div>

    <div class="content">
      <!-- HEADER -->
      <div class="header">
        <strong>{{ activity.user }}</strong>
        <span class="badge">{{ activity.type }}</span>
      </div>

      <!-- DESC -->
      <p class="description">
        {{ activity.description }}
      </p>

      <!-- FOOTER -->
      <div class="footer">
        <span v-if="activity.xp" class="xp"> +{{ activity.xp }} XP </span>
        <span class="time">{{ activity.time }}</span>
      </div>

      <!-- ACTIONS -->
      <div class="actions">
        <button @click="emit('toggle-like', activity.id)">❤️ {{ activity.likes }}</button>

        <button @click="toggleComments">💬 {{ activity.comments.length }}</button>
      </div>

      <!-- COMMENTS -->
      <div v-if="showComments" class="comments">
        <div v-for="c in activity.comments" :key="c.id" class="comment">
          <strong>{{ c.user }}</strong>
          <span>{{ c.text }}</span>
        </div>

        <!-- INPUT -->
        <div class="comment-input">
          <input v-model="newComment" placeholder="Escreva um comentário..." />
          <button @click="submitComment">Enviar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  gap: 12px;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #e5e5e5;
}

.icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ddd;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.actions {
  display: flex;
  gap: 16px;
  margin-top: 8px;
}

.comments {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.comment {
  font-size: 13px;
}

.comment-input {
  display: flex;
  gap: 8px;
}

.comment-input input {
  flex: 1;
}
</style>
