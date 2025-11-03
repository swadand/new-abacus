export function fireConfetti() {
  const particles = []
  const count = 40
  const colors = ["#ff4d4d","#ffd11a","#4dd14d","#4da6ff","#ff66cc"]

  const canvas = document.createElement("canvas")
  canvas.style.position = "fixed"
  canvas.style.top = 0
  canvas.style.left = 0
  canvas.style.width = "100%"
  canvas.style.height = "100%"
  canvas.style.pointerEvents = "none"
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  document.body.appendChild(canvas)

  const ctx = canvas.getContext("2d")

  for (let i = 0; i < count; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      size: Math.random() * 6 + 4,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 1) * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 60 + Math.random() * 20,
    })
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    particles.forEach(p => {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.1
      p.life--
      ctx.fillStyle = p.color
      ctx.fillRect(p.x, p.y, p.size, p.size)
    })
    particles.filter(p => p.life > 0)
    if (particles.some(p => p.life > 0)) requestAnimationFrame(animate)
    else canvas.remove()
  }

  animate()
}
