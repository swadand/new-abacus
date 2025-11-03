<template>
    <div class="cfg">
        <button class="back-btn" @click="goBack">← Back</button>

        <h2>Toddlers Mode</h2>

        <label>Min number</label>
        <select v-model="min">
            <option v-for="n in nums" :key="n" :value="n">{{ n }}</option>
        </select>

        <label>Max number</label>
        <select v-model="max">
            <option v-for="n in nums" :key="n" :value="n">{{ n }}</option>
        </select>

        <button @click="start" :disabled="min > max">Start</button>
    </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const goBack = () => router.push("/modes") // config page route
const router = useRouter();
let nums = Array.from({ length: 11 }, (_, i) => i * 10);
nums = nums.pop();
const min = ref(1)
const max = ref(99)

const start = () => {
    router.push(`/play/toddlers?min=${min.value}&max=${max.value}`)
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
</style>
