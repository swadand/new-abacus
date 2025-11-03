<template>
    <div class="play">
        <button class="back-btn" @click="goBack">← Back</button>

        <h2>Arithmetic Mania</h2>

        <div class="question-card">
            <div class="question">{{ qText }}</div>
        </div>

        <input type="number" v-model="answer" class="inp" placeholder="Your answer" @keyup.enter="check" />

        <button @click="check" :disabled="canNext" class="btn">Submit</button>

        <div v-if="feedback" class="feedback" :class="feedbackClass">
            {{ feedback }}
        </div>

        <!-- Modal -->
        <div v-if="canNext" class="modal-overlay" @click="next">
            <div class="modal" @click.stop>
                <div class="modal-content">
                    <h3>🎉 Correct!</h3>
                    <p>Great job! Ready for the next one?</p>
                    <button @click="next" class="btn btn-large">Next Question</button>
                </div>
            </div>
        </div>

        <!-- Confetti Canvas -->
        <canvas ref="confettiCanvas" class="confetti-canvas"></canvas>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { useRoute, useRouter } from "vue-router"

const router = useRouter()
const route = useRoute()
const confettiCanvas = ref(null)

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

const feedbackClass = computed(() => ({
    'feedback--correct': canNext.value,
    'feedback--wrong': feedback.value && !canNext.value
}))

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
        triggerConfetti()
    } else {
        feedback.value = "Try again"
    }
}

function next() {
    if (!canNext.value) return
    makeQuestion()
}

const qText = computed(() => `${a.value} ${op.value} ${b.value} = ?`)

// Confetti animation
function triggerConfetti() {
    const canvas = confettiCanvas.value
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const confettiPieces = []
    const confettiCount = 150
    const colors = ['#0072BB', '#00a8e8', '#ffd60a', '#ff006e', '#8338ec', '#3a86ff']

    for (let i = 0; i < confettiCount; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            width: Math.random() * 10 + 5,
            height: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5,
            velocityX: Math.random() * 4 - 2,
            velocityY: Math.random() * 3 + 2,
            opacity: 1
        })
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        let allOffScreen = true

        confettiPieces.forEach(piece => {
            ctx.save()
            ctx.translate(piece.x, piece.y)
            ctx.rotate((piece.rotation * Math.PI) / 180)
            ctx.globalAlpha = piece.opacity
            ctx.fillStyle = piece.color
            ctx.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height)
            ctx.restore()

            piece.x += piece.velocityX
            piece.y += piece.velocityY
            piece.rotation += piece.rotationSpeed
            piece.velocityY += 0.1

            if (piece.y < canvas.height + 50) {
                allOffScreen = false
            }
        })

        if (!allOffScreen) {
            requestAnimationFrame(animate)
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
        }
    }

    animate()
}

onMounted(() => {
    makeQuestion()
})
</script>

<style scoped>
.play {
    min-height: 100vh;
    padding: 60px 24px 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;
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

h2 {
    margin: 0;
    color: #fff;
}

.question-card {
    min-width: 320px;
    padding: 40px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;
}

.question {
    font-size: 42px;
    font-weight: bold;
    color: #0072BB;
}

.inp {
    font-size: 24px;
    padding: 12px 16px;
    text-align: center;
    width: 200px;
    border: 2px solid #ddd;
    border-radius: 8px;
}

.inp:focus {
    outline: none;
    border-color: #0072BB;
}

.btn {
    padding: 12px 32px;
    font-size: 16px;
    font-weight: 600;
    border: none;
    border-radius: 8px;
    background: #0072BB;
    color: #fff;
    cursor: pointer;
    transition: all 0.2s;
}

.btn:hover:not(:disabled) {
    background: #005a94;
}

.btn:disabled {
    background: #ccc;
    cursor: not-allowed;
}

.btn-large {
    padding: 16px 48px;
    font-size: 18px;
}

.feedback {
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 18px;
    font-weight: 600;
}

.feedback--correct {
    background: #d4edda;
    color: #155724;
}

.feedback--wrong {
    background: #fff3cd;
    color: #856404;
}

/* Modal */
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    animation: fadeIn 0.2s ease;
}

.modal {
    background: #fff;
    border-radius: 16px;
    padding: 32px;
    max-width: 400px;
    width: 90%;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    animation: slideUp 0.3s ease;
}

.modal-content {
    text-align: center;
}

.modal-content h3 {
    margin: 0 0 16px 0;
    font-size: 28px;
    color: #0072BB;
}

.modal-content p {
    margin: 0 0 24px 0;
    font-size: 16px;
    color: #666;
}

/* Confetti Canvas */
.confetti-canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1000;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes slideUp {
    from {
        transform: translateY(20px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}
</style>