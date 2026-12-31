import { useMemo } from 'react'

interface Petal {
  id: number
  left: string
  delay: string
  duration: string
  size: string
  opacity: number
  emoji: string
}

export default function FloatingPetals() {
  const petals = useMemo<Petal[]>(() => {
    const emojis = ['🌸', '🌺', '✿', '❀', '🌷']
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${7 + Math.random() * 6}s`,
      size: `${14 + Math.random() * 10}px`,
      opacity: 0.5 + Math.random() * 0.4,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    }))
  }, [])

  return (
    <div className="petal-container" aria-hidden="true">
      {petals.map(p => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            top: '-20px',
            left: p.left,
            fontSize: p.size,
            opacity: p.opacity,
            animationName: 'petalFall',
            animationDuration: p.duration,
            animationDelay: p.delay,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'linear',
            willChange: 'transform',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  )
}
