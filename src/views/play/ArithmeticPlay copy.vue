<template>
    <div class="play">
        <button class="back-btn" @click="goBack">← Back</button>
        <h2>Arithmetic Mania</h2>

        <div class="question">{{ qText }}</div>

        <input type="number" v-model="answer" class="inp" placeholder="Answer" />

        <button @click="check">Submit</button>
        <button @click="next" :disabled="!canNext">Next</button>

        <div v-if="feedback">{{ feedback }}</div>
    </div>
</template>

<script setup>
import { ref, computed } from "vue"
import { useRoute, useRouter } from "vue-router"

const router = useRouter()
const route = useRoute()

const goBack = () => router.push("/mode/arithmetic-mania")

const opMap = {
  add: "+",
  sub: "-",
  mul: "×",
  div: "÷",
}
const rawOps = (route.query.ops || "add").split(",")
const ops = rawOps.map(o => opMap[o]).filter(Boolean)

const digits = Number(route.query.digits || 1)
const maxRange = Number(route.query.range || 10)

const nMin = digits === 1 ? 1 : 10
const nMax = digits === 1 ? maxRange : Math.min(maxRange * 10, 99)

const a = ref(0)
const b = ref(0)
const op = ref("+")

const answer = ref("")
const feedback = ref("")
const canNext = ref(false)
const correctAns = ref(null)

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function pickOp() {
    return ops[Math.floor(Math.random() * ops.length)]
}

function makeQuestion() {
    op.value = pickOp()
    console.log(op.value);

    let x, y

    if (op.value === "÷") {
        // ensure whole number division
        y = rand(nMin, nMax)
        // avoid zero
        if (y === 0) y = 1
        const k = rand(1, Math.floor(nMax / y))
        x = y * k
    } else {
        x = rand(nMin, nMax)
        y = rand(nMin, nMax)
    }

    a.value = x
    b.value = y

    switch (op.value) {
        case "+": correctAns.value = x + y; break
        case "-": correctAns.value = x - y; break
        case "×": correctAns.value = x * y; break
        case "÷": correctAns.value = x / y; break
    }

    answer.value = ""
    feedback.value = ""
    canNext.value = false
}

function check() {
    if (Number(answer.value) === correctAns.value) {
        feedback.value = "Correct"
        canNext.value = true
    } else {
        feedback.value = "Try again"
    }
}

function next() {
    if (!canNext.value) return
    makeQuestion()
}

const qText = computed(() => `${a.value} ${op.value} ${b.value} = ?`)

makeQuestion()
</script>

<style scoped>
.play {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
    position: relative;
}

.back-btn {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 8px 12px;
}

.question {
    font-size: 32px;
    font-weight: bold;
}

.inp {
    font-size: 22px;
    padding: 8px;
    text-align: center;
    width: 140px;
}
</style>
