'use client'

import { useEffect, useRef } from 'react'

type ParticleType = 'petals' | 'stars' | 'sparkles'

interface ParticleCanvasProps {
  type: ParticleType
  count: number
  isLight?: boolean
}


interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  rotation: number
  rotationSpeed: number
  opacity: number
}

export default function ParticleCanvas({ type, count, isLight }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    const initParticles = () => {
      particles = []
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * (type === 'stars' ? 3 : 15) + 5,
          speedX: Math.random() * 2 - 1,
          speedY: Math.random() * 1 + 0.5,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: Math.random() * 0.05 - 0.025,
          opacity: Math.random() * 0.5 + 0.3,
        })
      }
    }

    const drawPetal = (p: Particle) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.bezierCurveTo(-p.size, -p.size, -p.size, p.size, 0, p.size)
      ctx.bezierCurveTo(p.size, p.size, p.size, -p.size, 0, 0)
      ctx.fillStyle = isLight ? `rgba(255, 105, 180, ${p.opacity * 0.4})` : `rgba(255, 182, 193, ${p.opacity})`
      ctx.fill()
      ctx.restore()
    }

    const drawStar = (p: Particle) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.beginPath()
      ctx.arc(0, 0, p.size / 4, 0, Math.PI * 2)
      ctx.fillStyle = isLight ? `rgba(0, 0, 0, ${p.opacity * 0.2})` : `rgba(255, 255, 255, ${p.opacity})`
      if (!isLight) {
        ctx.shadowBlur = 10
        ctx.shadowColor = 'white'
      }
      ctx.fill()
      ctx.restore()
    }

    const drawSparkle = (p: Particle) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.beginPath()
      for (let i = 0; i < 4; i++) {
        ctx.lineTo(0, -p.size)
        ctx.lineTo(p.size / 4, 0)
        ctx.rotate(Math.PI / 2)
      }
      ctx.fillStyle = isLight ? `rgba(0, 0, 0, ${p.opacity * 0.2})` : `rgba(255, 255, 255, ${p.opacity})`
      ctx.fill()
      ctx.restore()
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        if (type === 'petals') drawPetal(p)
        else if (type === 'stars') drawStar(p)
        else if (type === 'sparkles') drawSparkle(p)

        p.x += p.speedX
        p.y += p.speedY
        p.rotation += p.rotationSpeed

        if (p.y > canvas.height) p.y = -20
        if (p.x > canvas.width) p.x = 0
        if (p.x < 0) p.x = canvas.width
      })

      animationFrameId = requestAnimationFrame(render)
    }

    window.addEventListener('resize', resize)
    resize()
    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [type, count, isLight])


  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
