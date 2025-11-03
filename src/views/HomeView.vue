<template>
  <div class="home">
    <canvas ref="canvasEl" class="bg"></canvas>

    <div class="content">
      <img src="/abacus_logo.png" alt="abacus_logo" class="abacus_logo" />
      <button class="play-btn" @click="goModes">Play</button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const goModes = () => router.push("/modes")

const canvasEl = ref(null)
const beads = []
const beadCount = 40

function initCanvas() {
  const c = canvasEl.value
  const ctx = c.getContext("2d")
  c.width = window.innerWidth
  c.height = window.innerHeight

  for (let i = 0; i < beadCount; i++) {
    beads.push({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: 6 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
    })
  }

  function draw() {
    ctx.clearRect(0, 0, c.width, c.height)
    beads.forEach(b => {
      b.x += b.vx
      b.y += b.vy
      if (b.x < 0 || b.x > c.width) b.vx *= -1
      if (b.y < 0 || b.y > c.height) b.vy *= -1

      // Draw bead shape (two flipped trapezoids)
      const halfHeight = b.r
      const topWidth = b.r * 0.5      // narrower at top
      const middleWidth = b.r * 1.2   // wider in middle
      const bottomWidth = b.r * 0.5   // narrower at bottom

      ctx.beginPath()
      // Top point
      ctx.moveTo(b.x - topWidth, b.y - halfHeight)
      // Top right
      ctx.lineTo(b.x + topWidth, b.y - halfHeight)
      // Middle right (widest point)
      ctx.lineTo(b.x + middleWidth, b.y)
      // Bottom right
      ctx.lineTo(b.x + bottomWidth, b.y + halfHeight)
      // Bottom left
      ctx.lineTo(b.x - bottomWidth, b.y + halfHeight)
      // Middle left (widest point)
      ctx.lineTo(b.x - middleWidth, b.y)
      // Close path back to top
      ctx.closePath()
      
      ctx.fillStyle = "#1E91D6"
      ctx.fill()
    })
    requestAnimationFrame(draw)
  }
  draw()
}

onMounted(initCanvas)
</script>

<style scoped>
.home {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
}

.abacus_logo {
  max-width: 100%;
}

.bg {
  position: absolute;
  inset: 0;
  background: #0072BB;
}

.content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.logo {
  height: 120px;
}

.play-btn {
  padding: 12px 32px;
  font-size: 20px;
  border: none;
  border-radius: 8px;
  background: #392B58;
  color: #fff;
  cursor: pointer;
}
</style>
