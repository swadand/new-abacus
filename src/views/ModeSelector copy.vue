<template>
  <div class="modes">
    <h1>Select Mode</h1>

    <div class="mode-list">
      <button @click="go('/mode/toddlers')" class="mode-btn">
        Toddlers
        <small>Guess numbers from abacus image</small>
      </button>

      <button @click="go('/mode/arithmetic-mania')" class="mode-btn">
        Arithmetic Mania
        <small>Ops (+ − × ÷) with digit/range rules</small>
      </button>

      <button @click="go('/mode/infinite-race')" class="mode-btn">
        Infinite Race
        <small>Endless generator with milestones</small>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router"
const router = useRouter()
const go = (path) => router.push(path)
</script>

<style scoped>
.modes {
  padding: 24px;
  text-align: center;
}

.mode-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 360px;
  margin: 40px auto 0;
}

.mode-btn {
  padding: 16px;
  font-size: 20px;
  border: 1px solid #ccc;
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  display: flex;
  flex-direction: column;
}

.mode-btn small {
  font-size: 14px;
  opacity: 0.6;
}
</style>
