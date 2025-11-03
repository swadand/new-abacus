<template>
  <div class="config-page">
    <button class="back-btn" @click="goBack" aria-label="Go back">
      <span class="back-icon">←</span>
      <span>Back</span>
    </button>

    <div class="config-container">
      <header class="config-header">
        <span class="mode-icon">🧮</span>
        <h2 class="config-title">Toddlers Mode</h2>
        <p class="config-subtitle">Configure your number range</p>
      </header>

      <form class="config-form" @submit.prevent="start">
        <div class="form-group">
          <label for="min-number" class="form-label">Minimum Number</label>
          <select 
            id="min-number"
            v-model="min" 
            class="form-select"
          >
            <option v-for="n in numberOptions" :key="n" :value="n">
              {{ n }}
            </option>
          </select>
        </div>

        <div class="form-group">
          <label for="max-number" class="form-label">Maximum Number</label>
          <select 
            id="max-number"
            v-model="max" 
            class="form-select"
          >
            <option v-for="n in numberOptions" :key="n" :value="n">
              {{ n }}
            </option>
          </select>
        </div>

        <div v-if="min > max" class="error-message">
          ⚠️ Minimum cannot be greater than maximum
        </div>

        <button 
          type="submit"
          class="start-btn" 
          :disabled="min > max"
          :class="{ 'start-btn--disabled': min > max }"
        >
          Start Game
        </button>
      </form>

      <div class="range-preview">
        <p class="range-text">
          Numbers from <strong>{{ min }}</strong> to <strong>{{ max }}</strong>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

// Generate numbers: 0, 10, 20, ..., 100
const numberOptions = computed(() => 
  Array.from({ length: 11 }, (_, i) => i * 10)
)

const min = ref(10)
const max = ref(100)

const goBack = () => router.push("/modes")

const start = () => {
  if (min.value <= max.value) {
    router.push(`/play/toddlers?min=${min.value}&max=${max.value}`)
  }
}
</script>

<style scoped>
.config-page {
  min-height: 100vh;
  padding: 24px;
  background: linear-gradient(135deg, #0072BB 0%, #005a94 100%);
  position: relative;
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

.config-container {
  max-width: 420px;
  margin: 80px auto 0;
  background: #ffffff;
  border-radius: 20px;
  padding: 40px 32px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.config-header {
  text-align: center;
  margin-bottom: 32px;
}

.mode-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 16px;
}

.config-title {
  font-size: 28px;
  font-weight: 700;
  color: #0072BB;
  margin: 0 0 8px 0;
}

.config-subtitle {
  font-size: 15px;
  color: #666;
  margin: 0;
}

.config-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.form-select {
  padding: 14px 16px;
  font-size: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  background: #ffffff;
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
  padding-right: 40px;
}

.form-select:hover {
  border-color: #0072BB;
}

.form-select:focus {
  outline: none;
  border-color: #0072BB;
  box-shadow: 0 0 0 3px rgba(0, 114, 187, 0.1);
}

.error-message {
  padding: 12px 16px;
  background: #fff3cd;
  border: 1px solid #ffc107;
  border-radius: 8px;
  color: #856404;
  font-size: 14px;
  text-align: center;
}

.start-btn {
  padding: 16px 32px;
  font-size: 18px;
  font-weight: 600;
  border: none;
  border-radius: 12px;
  background: #0072BB;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 8px;
}

.start-btn:hover:not(:disabled) {
  background: #005a94;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 114, 187, 0.3);
}

.start-btn:active:not(:disabled) {
  transform: translateY(0);
}

.start-btn--disabled {
  background: #ccc;
  cursor: not-allowed;
  opacity: 0.6;
}

.range-preview {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e0e0e0;
  text-align: center;
}

.range-text {
  font-size: 15px;
  color: #666;
  margin: 0;
}

.range-text strong {
  color: #0072BB;
  font-weight: 700;
}

@media (min-width: 768px) {
  .config-container {
    padding: 48px 40px;
  }
  
  .config-title {
    font-size: 32px;
  }
}
</style>