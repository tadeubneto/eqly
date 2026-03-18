<script setup lang="ts">
import ProfileCard from '@/components/profile/ProfileCard.vue'

const profile = {
  name: 'Tadeu Neto',
  username: 'tadeu.eqly',
  avatar: 'https://i.pravatar.cc/100',
  posts: 12,
  followers: 340,
  following: 180,
}
</script>

<template>
  <div class="home-container">
    <aside class="sidebar">
      <ProfileCard :profile="profile" />
    </aside>

    <main class="feed"></main>
  </div>
</template>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
}

.sidebar {
  width: 100%;
}

.feed {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

@media (min-width: 768px) {
  .home-container {
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
  }

  .feed {
    width: 600px;
  }

  .sidebar {
    width: 280px;
    position: sticky;
    top: 16px;
  }
}
</style>
