<template>
  <div class="config-page">
    <button class="back-btn" @click="goBack" aria-label="Go back">
      <span class="back-icon">←</span>
      <span>Back</span>
    </button>

    <div class="config-container">
      <header class="config-header">
        <span class="mode-icon">🏁</span>
        <h2 class="config-title">Infinite Race</h2>
        <p class="config-subtitle">Endless challenge with milestones</p>
      </header>

      <form class="config-form" @submit.prevent="start">
        <div class="form-group">
          <label class="form-label">Milestones</label>
          <p class="form-description">Unlock achievements at these question counts</p>
          <div class="milestones-grid">
            <span 
              v-for="m in milestones" 
              :key="m" 
              class="milestone-badge"
            >
              🎯 {{ m }}
            </span>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Operations</label>
          <div class="ops-grid">
            <label 
              v-for="op in ops" 
              :key="op.code"
              class="op-checkbox"
              :class="{ 'op-checkbox--selected': selectedOps.includes(op.code) }"
            >
              <input 
                type="checkbox" 
                v-model="selectedOps" 
                :value="op.code"
                class="op-input"
              />
              <span class="op-label">{{ op.label }}</span>
              <span class="op-name">{{ op.name }}</span>
            </label>
          </div>
          <div v-if="selectedOps.length === 0" class="error-message">
            ⚠️ Please select at least one operation
          </div>
        </div>

        <div class="form-group">
          <label for="digits-select" class="form-label">Digits per Number</label>
          <select 
            id="digits-select"
            v-model="digits" 
            class="form-select"
          >
            <option value="1">Single digit (1-9)</option>
            <option value="2">Double digit (10-99)</option>
          </select>
        </div>

        <div class="form-group">
          <label for="range-select" class="form-label">Number Range</label>
          <select 
            id="range-select"
            v-model="range" 
            class="form-select"
          >
            <option v-for="n in ranges" :key="n" :value="n">
              1 to {{ n }}
            </option>
          </select>
        </div>

        <button 
          type="submit"
          class="start-btn" 
          :disabled="selectedOps.length === 0"
          :class="{ 'start-btn--disabled': selectedOps.length === 0 }"
        >
          Start Race
        </button>
      </form>

      <div class="config-preview">
        <p class="preview-title">Current Settings:</p>
        <div class="preview-items">
          <div class="preview-item">
            <span class="preview-label">Operations:</span>
            <span class="preview-value">{{ operationsText }}</span>
          </div>
          <div class="preview-item">
            <span class="preview-label">Digits:</span>
            <span class="preview-value">{{ digitsText }}</span>
          </div>
          <div class="preview-item">
            <span class="preview-label">Range:</span>
            <span class="preview-value">1-{{ range }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const milestones = [5, 10, 30, 50, 100, 300, 500]

const ops = [
  { code: "add", label: "+", name: "Add" },
  { code: "sub", label: "−", name: "Subtract" },
  { code: "mul", label: "×", name: "Multiply" },
  { code: "div", label: "÷", name: "Divide" },
]

const selectedOps = ref(["add"])
const digits = ref("1")
const ranges = Array.from({ length: 10 }, (_, i) => i + 1)
const range = ref(10)

const operationsText = computed(() => {
  if (selectedOps.value.length === 0) return "None selected"
  return selectedOps.value
    .map(code => ops.find(op => op.code === code)?.label)
    .join(" ")
})

const digitsText = computed(() => 
  digits.value === "1" ? "Single" : "Double"
)

const goBack = () => router.push("/modes")

const start = () => {
  if (selectedOps.value.length === 0) return
  
  const opsQ = selectedOps.value.join(",")
  router.push(`/play/infinite-race?ops=${opsQ}&digits=${digits.value}&range=${range.value}`)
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
  max-width: 520px;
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
  gap: 28px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-label {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.form-description {
  font-size: 13px;
  color: #666;
  margin: -8px 0 0 0;
}

.milestones-grid {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.milestone-badge {
  padding: 8px 14px;
  background: linear-gradient(135deg, rgba(0, 114, 187, 0.1) 0%, rgba(0, 114, 187, 0.05) 100%);
  border: 2px solid rgba(0, 114, 187, 0.2);
  border-radius: 20px;
  color: #0072BB;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.milestone-badge:hover {
  background: linear-gradient(135deg, rgba(0, 114, 187, 0.15) 0%, rgba(0, 114, 187, 0.08) 100%);
  border-color: rgba(0, 114, 187, 0.3);
  transform: translateY(-2px);
}

.ops-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.op-checkbox {
  position: relative;
  padding: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: #ffffff;
}

.op-checkbox:hover {
  border-color: #0072BB;
  background: rgba(0, 114, 187, 0.02);
}

.op-checkbox--selected {
  border-color: #0072BB;
  background: rgba(0, 114, 187, 0.08);
}

.op-input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
}

.op-label {
  font-size: 32px;
  font-weight: 700;
  color: #0072BB;
}

.op-name {
  font-size: 13px;
  color: #666;
  font-weight: 500;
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

.config-preview {
  margin-top: 28px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  border: 2px solid #e0e0e0;
}

.preview-title {
  font-size: 14px;
  font-weight: 600;
  color: #666;
  margin: 0 0 12px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.preview-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.preview-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.preview-label {
  font-size: 14px;
  color: #666;
}

.preview-value {
  font-size: 15px;
  font-weight: 600;
  color: #0072BB;
}

@media (min-width: 768px) {
  .config-container {
    padding: 48px 40px;
  }
  
  .config-title {
    font-size: 32px;
  }
  
  .ops-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>