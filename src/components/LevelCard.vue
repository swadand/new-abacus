<template>
  <button
    class="level-card"
    :disabled="locked"
    @click="$emit('click')"
  >
    <span>Level {{ level }}</span>
    <span v-if="locked">🔒</span>
  </button>
</template>

<script setup>
defineProps({
  level: Number,
  locked: Boolean,
})
</script>

<style scoped>
.level-card {
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  text-align: center;
}
</style>
