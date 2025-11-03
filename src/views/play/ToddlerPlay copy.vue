<template>
    <div class="play">
        <button class="back-btn" @click="goBack">← Back</button>

        <h2>Toddlers Mode</h2>

        <div class="img-wrap">
            <img :src="imgSrc" class="abacus-img" />
        </div>

        <input type="number" v-model="answer" class="inp" placeholder="Your answer" />

        <button @click="check">Submit</button>

        <button @click="next" :disabled="!canNext">
            Next
        </button>

        <button @click="load">Skip</button>
        <div v-if="feedback" class="feedback">{{ feedback }}</div>
    </div>
</template>

<script setup>
import { ref, computed } from "vue"
import { useRoute, useRouter } from "vue-router"

const router = useRouter()
const route = useRoute()

const min = Number(route.query.min) || 0
const max = Number(route.query.max) || 100

const current = ref(null)
const answer = ref("")
const feedback = ref("")
const canNext = ref(false)

function randomNum() {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

const goBack = () => router.push("/mode/toddlers") // config page route

function load() {
    current.value = randomNum()
    answer.value = ""
    feedback.value = ""
    canNext.value = false
}

function check() {
    if (Number(answer.value) === current.value) {
        feedback.value = "Correct"
        canNext.value = true
    } else {
        feedback.value = "Try again"
    }
}

function next() {
    if (!canNext.value) return
    load()
}

const imgSrc = computed(() => `/abacus_toddlers/${current.value}.png`)

load()
</script>

<style scoped>
.back-btn {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 8px 12px;
}

.play {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
}

.img-wrap {
    width: 200px;
    height: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.abacus-img {
    max-width: 100%;
    max-height: 100%;
}

.inp {
    font-size: 20px;
    padding: 8px;
    text-align: center;
    width: 120px;
}

.feedback {
    font-size: 20px;
}
</style>
