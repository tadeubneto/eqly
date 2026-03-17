<template>
  <div class="card">
    <slot />
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.card {
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e5e5e5;
  background: white;
}
</style>