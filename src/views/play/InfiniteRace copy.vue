<template>
    <div class="play">
        <button class="back-btn" @click="goBack">← Back</button>

        <h2>Infinite Race</h2>

        <div class="score">Score: {{ score }} | Time: {{ time }}</div>
        <div class="score"></div>

        <div v-if="milestoneText" class="milestone">
            {{ milestoneText }}
        </div>

        <div class="question">{{ qText }}</div>

        <input type="number" v-model="answer" class="inp" placeholder="Answer" />

        <button @click="check" :disabled="gameOver">Submit</button>
        <button @click="next" :disabled="!canNext">Next</button>

        <button v-if="gameOver" @click="restart" class="btn-wood">
            Restart
        </button>

        <div v-if="feedback" class="feedback">{{ feedback }}</div>
    </div>
</template>

<script setup>
import { fireConfetti } from "@/utils/confetti"
import { fireMilestoneConfetti } from "@/utils/milestoneConfetti"
import { ref, computed, onUnmounted } from "vue"
import { useRoute, useRouter } from "vue-router"

const router = useRouter()
const route = useRoute()

const goBack = () => {
    router.push("/mode/infinite-race");
    onUnmounted(() => clearInterval(timer))
}

// decode ops
const opMap = { add: "+", sub: "-", mul: "×", div: "÷" }
const rawOps = (route.query.ops || "add").split(",")
const ops = rawOps.map(o => opMap[o]).filter(Boolean)

const digits = Number(route.query.digits || 1)
const maxRange = Number(route.query.range || 10)

const nMin = digits === 1 ? 1 : 10
const nMax = digits === 1 ? maxRange : Math.min(maxRange * 10, 99)

const milestones = [5, 10, 30, 50, 100, 300, 500]

const a = ref(0)
const b = ref(0)
const op = ref("+")
const correctAns = ref(null)

const time = ref(30) // seconds start
let timer = null

const answer = ref("")
const feedback = ref("")
const canNext = ref(false)
const score = ref(0)
const milestoneText = ref("")
const gameOver = ref(false)

function startTimer() {
    clearInterval(timer)
    timer = setInterval(() => {
        time.value--
        if (time.value <= 0) {
            clearInterval(timer)
            feedback.value = "Time up"
            canNext.value = false
            gameOver.value = true
        }
    }, 1000)
}

function restart() {
  score.value = 0
  time.value = 30
  gameOver.value = false
  feedback.value = ""
  canNext.value = false
  makeQuestion()
  startTimer()
}

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function pickOp() {
    return ops[Math.floor(Math.random() * ops.length)]
}

function makeQuestion() {
    op.value = pickOp()

    let x, y

    if (op.value === "÷") {
        y = rand(nMin, nMax)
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
        fireConfetti()
        score.value++
        time.value += 5 // reward

        if (milestones.includes(score.value)) {
            milestoneText.value = `Milestone reached: ${score.value}`
            fireMilestoneConfetti()
            setTimeout(() => milestoneText.value = "", 1500)
        }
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
startTimer()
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

.score {
    font-size: 20px;
    margin-top: 40px;
}

.milestone {
    font-size: 18px;
    color: #0a7;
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
