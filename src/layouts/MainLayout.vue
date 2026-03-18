<template>
  <div class="layout">
    <AppHeader />

    <div class="layout-body">
      <aside class="sidebar-left">
        <BaseCard>
          <p>Perfil</p>
        </BaseCard>
      </aside>

      <main class="content">
        <slot />
      </main>

      <aside class="sidebar-right">
        <BaseCard>
          <p>Sugestões</p>
        </BaseCard>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
</script>

<style scoped>
.layout {
  max-height: 100vh;
}

.layout-body {
  display: grid;
  grid-template-columns: 250px 1fr 250px;
  gap: 1rem;
  padding: 1rem;
  border: solid 1px green;
}

.content {
  max-width: 600px;
  margin: 0 auto;
  width: 100%;
}

.sidebar-left,
.sidebar-right {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
