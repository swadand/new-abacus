<template>
    <div class="cfg">
        <button class="back-btn" @click="goBack">← Back</button>

        <h2>Infinite Race</h2>

        <label>Milestones</label>
        <div class="milestones">
            <span v-for="m in ms" :key="m">{{ m }}</span>
        </div>

        <label>Operations</label>
        <div class="ops">
            <label v-for="op in ops" :key="op">
                <input type="checkbox" v-model="selectedOps" :value="op.code" /> {{ op.label }}
            </label>
        </div>

        <label>Digits</label>
        <select v-model="digits">
            <option value="1">Single</option>
            <option value="2">Double</option>
        </select>

        <label>Range</label>
        <select v-model="range">
            <option v-for="n in ranges" :key="n" :value="n">{{ n }}</option>
        </select>

        <button @click="start">Start</button>
    </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const goBack = () => router.push("/modes")

const router = useRouter()

const ms = [5, 10, 30, 50, 100, 300, 500]
const ops = [
  { code: "add", label: "+" },
  { code: "sub", label: "−" },
  { code: "mul", label: "×" },
  { code: "div", label: "÷" },
]
const selectedOps = ref(["add"])

const digits = ref("1")
const ranges = Array.from({ length: 10 }, (_, i) => i + 1)
const range = ref(10)

const start = () => {
    const opsQ = selectedOps.value.join(",")
    router.push(`/play/infinite-race?ops=${opsQ}&digits=${digits.value}&range=${range.value}`)
}
</script>

<style scoped>
.back-btn {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 8px 12px;
}

.cfg {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-width: 320px;
    margin: 0 auto;
}

.ops {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.milestones {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 14px;
    opacity: .6;
}
</style>
