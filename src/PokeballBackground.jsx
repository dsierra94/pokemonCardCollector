import { useCallback, useEffect, useRef } from 'react'
import Particles from '@tsparticles/react'

export const BALLS = [
  { name: 'poke', src: '/img/poke-ball.png' },
  { name: 'great', src: '/img/great-ball.png' },
  { name: 'ultra', src: '/img/ultra-ball.png' },
  { name: 'master', src: '/img/master-ball.png' },
]

const ballShape = (ball) => ({
  type: 'image',
  options: { image: { name: ball.name, src: ball.src, width: 30, height: 30, replaceColor: false } },
})

// All particles start as Pokéballs; clicking one swaps it for a random *different* ball.
const OPTIONS = {
  fullScreen: { enable: false },
  background: { color: 'transparent' },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    number: { value: 28, density: { enable: false } },
    shape: ballShape(BALLS[0]),
    opacity: { value: { min: 0.35, max: 0.8 } },
    size: { value: { min: 22, max: 48 } },
    rotate: { value: { min: 0, max: 360 }, animation: { enable: true, speed: 4 } },
    move: {
      enable: true,
      speed: { min: 0.4, max: 1.4 },
      direction: 'none',
      random: true,
      straight: false,
      outModes: { default: 'out' },
    },
  },
}

function PokeballBackground() {
  const containerRef = useRef(null)
  const ballOf = useRef(new WeakMap()) // particle -> ball index (absent = 0, Pokéball)

  const particlesLoaded = useCallback((container) => {
    containerRef.current = container
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      const container = containerRef.current
      if (!container || e.target.closest('button, a, article, input, select')) return
      const canvas = container.canvas?.domElement
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      const ratio = canvas.width / rect.width
      const x = (e.clientX - rect.left) * ratio
      const y = (e.clientY - rect.top) * ratio

      const hit = container.particles.filter((p) => {
        const pos = p.getPosition()
        return Math.hypot(pos.x - x, pos.y - y) <= p.getRadius() + 6 * ratio
      })
      const particle = hit[hit.length - 1] // topmost drawn
      if (!particle) return

      const current = ballOf.current.get(particle) ?? 0
      const others = BALLS.map((_, i) => i).filter((i) => i !== current)
      const next = others[Math.floor(Math.random() * others.length)]
      const pos = particle.getPosition()
      const size = particle.getRadius()

      container.particles.remove(particle)
      const created = container.particles.addParticle(
        { x: pos.x, y: pos.y },
        { shape: ballShape(BALLS[next]), size: { value: size } },
      )
      if (created) ballOf.current.set(created, next)
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])

  return <Particles id="pokeballs" className="pokeballs" options={OPTIONS} particlesLoaded={particlesLoaded} />
}

export default PokeballBackground
