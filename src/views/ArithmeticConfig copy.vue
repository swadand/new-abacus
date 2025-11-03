<template>
    <div class="cfg">
        <button class="back-btn" @click="goBack">← Back</button>
        <h2>Arithmetic Mania</h2>

        <label>Operations</label>
        <div class="ops">
            <label v-for="op in ops" :key="op">
                <input type="checkbox" v-model="selectedOps" :value="op.code" /> {{ op.label }}
            </label>
        </div>

        <label>Digits per number</label>
        <select v-model="digits">
            <option value="1">Single digit</option>
            <option value="2">Double digit</option>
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
    router.push(`/play/arithmetic-mania?ops=${opsQ}&digits=${digits.value}&range=${range.value}`)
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
</style>
