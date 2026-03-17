<template>
  <div class="feed">
    <FeedItem
      v-for="post in posts"
      :key="post.id"
      :post="post"
    />
  </div>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import FeedItem from './FeedItem.vue'

const posts = shallowRef([
  { id: 1, author: 'João', content: 'Treino de hoje 🐎' },
  { id: 2, author: 'Maria', content: 'Novo equipamento!' }
])
</script>

<style scoped>
.feed {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>