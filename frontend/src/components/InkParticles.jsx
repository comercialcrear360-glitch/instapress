import { useEffect, useRef } from 'react'
import './InkParticles.css'

// Partículas de tinta y papel generadas con canvas 2D
export default function InkParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Colores de tinta offset (CMYK simulado)
    const colors = [
      'rgba(255, 100, 0, ',   // naranja tinta
      'rgba(255, 50, 0, ',    // rojo tinta
      'rgba(200, 80, 0, ',    // naranja oscuro
      'rgba(255, 180, 50, ',  // amarillo dorado
      'rgba(30, 30, 60, ',    // azul oscuro tinta
    ]

    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: canvas.height + 10,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(Math.random() * 1.2 + 0.4),
        radius: Math.random() * 4 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2,
        // Algunos son "salpicaduras" (elongadas)
        splat: Math.random() > 0.7,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.04,
        life: 1,
        decay: Math.random() * 0.004 + 0.002,
      }
    }

    // Generar partículas iniciales
    for (let i = 0; i < 60; i++) {
      const p = createParticle()
      p.y = Math.random() * canvas.height
      p.life = Math.random()
      particles.push(p)
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Añadir partículas nuevas gradualmente
      if (particles.length < 80 && Math.random() > 0.6) {
        particles.push(createParticle())
      }

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy
        p.angle += p.spin
        p.life -= p.decay

        const a = p.alpha * p.life

        ctx.save()
        ctx.globalAlpha = a
        ctx.translate(p.x, p.y)
        ctx.rotate(p.angle)

        if (p.splat) {
          // Gota de tinta elongada
          ctx.beginPath()
          ctx.ellipse(0, 0, p.radius * 0.5, p.radius * 2, 0, 0, Math.PI * 2)
          ctx.fillStyle = p.color + a + ')'
          ctx.fill()
        } else {
          // Gota redonda
          ctx.beginPath()
          ctx.arc(0, 0, p.radius, 0, Math.PI * 2)
          ctx.fillStyle = p.color + a + ')'
          ctx.fill()
        }

        ctx.restore()
      })

      // Eliminar partículas muertas
      particles = particles.filter(p => p.life > 0 && p.y > -20)

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="ink-particles" />
}
