<script setup lang="ts">
interface Profile {
  name: string
  username: string
  avatar: string
  posts: number
  followers: number
  following: number
}

const props = defineProps<{
  profile: Profile
}>()
</script>

<template>
  <aside class="profile-card">
    <div class="profile-header">
      <img :src="profile.avatar" alt="avatar" class="avatar" />

      <div class="user-info">
        <strong>{{ profile.name }}</strong>
        <span>@{{ profile.username }}</span>
      </div>
    </div>

    <div class="stats">
      <div>
        <strong>{{ profile.posts }}</strong>
        <span>Posts</span>
      </div>
      <div>
        <strong>{{ profile.followers }}</strong>
        <span>Seguidores</span>
      </div>
      <div>
        <strong>{{ profile.following }}</strong>
        <span>Seguindo</span>
      </div>
    </div>

    <button class="action-btn">Editar perfil</button>
  </aside>
</template>

<style scoped>
.profile-card {
  width: 280px;
  padding: 16px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.profile-header {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 16px;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-info span {
  font-size: 12px;
  opacity: 0.6;
}

.stats {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}

.stats div {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stats span {
  font-size: 12px;
  opacity: 0.6;
}

.action-btn {
  width: 100%;
  padding: 8px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
}
</style>
