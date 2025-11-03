<template>
  <div class="modes">
    <button class="back-btn" @click="goBack" aria-label="Go back">
      <span class="back-icon">←</span>
      <span>Back</span>
    </button>

    <header class="modes-header">
      <h1 class="modes-title">Select Mode</h1>
      <p class="modes-subtitle">Choose your learning adventure</p>
    </header>

    <div class="mode-list">
      <button 
        v-for="mode in modes" 
        :key="mode.path"
        @click="navigateTo(mode.path)" 
        class="mode-card"
      >
        <span class="mode-icon">{{ mode.icon }}</span>
        <h2 class="mode-name">{{ mode.name }}</h2>
        <p class="mode-description">{{ mode.description }}</p>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router"

const router = useRouter()

const modes = [
  {
    path: '/mode/toddlers',
    name: 'Toddlers',
    description: 'Guess numbers from abacus image',
    icon: '🧮'
  },
  {
    path: '/mode/arithmetic-mania',
    name: 'Arithmetic Mania',
    description: 'Ops (+ − × ÷) with digit/range rules',
    icon: '🔢'
  },
  {
    path: '/mode/infinite-race',
    name: 'Infinite Race',
    description: 'Endless generator with milestones',
    icon: '🏁'
  }
]
const goBack = () => router.push("/")

const navigateTo = (path) => router.push(path)
</script>

<style scoped>
.modes {
  min-height: 100vh;
  padding: 48px 24px;
  background: linear-gradient(135deg, #0072BB 0%, #005a94 100%);
}


.back-btn {
  position: absolute;
  top: 20px;
  left: 20px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  color: #ffffff;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  backdrop-filter: blur(10px);
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateX(-2px);
}

.back-icon {
  font-size: 18px;
}

.modes-header {
  text-align: center;
  margin-bottom: 48px;
}

.modes-title {
  font-size: 36px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 12px 0;
}

.modes-subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.mode-list {
  display: grid;
  gap: 24px;
  max-width: 420px;
  margin: 0 auto;
}

.mode-card {
  padding: 28px 24px;
  border: none;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  text-align: left;
  transition: all 0.3s ease;
}

.mode-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.mode-card:active {
  transform: translateY(-2px);
}

.mode-icon {
  font-size: 40px;
  display: block;
  margin-bottom: 12px;
}

.mode-name {
  font-size: 22px;
  font-weight: 600;
  color: #0072BB;
  margin: 0 0 8px 0;
}

.mode-description {
  font-size: 15px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

@media (min-width: 768px) {
  .modes {
    padding: 64px 24px;
  }
  
  .modes-title {
    font-size: 48px;
  }
  
  .mode-list {
    max-width: 480px;
  }
}
</style>