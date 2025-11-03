export function fireMilestoneConfetti() {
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

  const colors = ["#ff4d4d","#ffd11a","#4dd14d","#4da6ff","#ff66cc"]
  const count = 60
  const particles = []

  function spawnSide(side) {
    for (let i = 0; i < count; i++) {
      particles.push({
        x: side === "left" ? 0 : canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 6 + 4,
        vx: side === "left"
          ? Math.random() * 4 + 2   // right direction
          : -(Math.random() * 4 + 2), // left direction
        vy: (Math.random() - 0.5) * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 80 + Math.random() * 20,
      })
    }
  }

  spawnSide("left")
  spawnSide("right")

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    particles.forEach(p => {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.05
      p.life--
      ctx.fillStyle = p.color
      ctx.fillRect(p.x, p.y, p.size, p.size)
    })

    if (particles.some(p => p.life > 0)) requestAnimationFrame(animate)
    else canvas.remove()
  }

  animate()
}
