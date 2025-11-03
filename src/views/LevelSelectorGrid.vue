<template>
  <div class="home">
    <h1>Abacus Master</h1>

    <button v-if="hasProgress" @click="continueGame">
      Continue Level {{ lastLevel }}
    </button>

    <h2>Levels</h2>
    <div class="levels">
      <LevelCard 
        v-for="n in totalLevels" 
        :key="n" 
        :level="n"
        :locked="n > unlockedLevel"
        @click="startLevel(n)" 
      />
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '@/stores/gameStore'
import LevelCard from '../components/LevelCard.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const store = useGameStore()

const totalLevels = 50
const unlockedLevel = store.unlockedLevel
const lastLevel = store.lastLevel
const hasProgress = lastLevel > 1

const startLevel = (level) => {
  if (level > unlockedLevel) return
  router.push(`/play/${level}`)
}

const continueGame = () => router.push(`/play/${lastLevel}`)
</script>

<style scoped>
.home { padding: 20px; }
.levels { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
</style>
