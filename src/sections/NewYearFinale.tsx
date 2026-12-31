import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONTENT } from '../config/content'

interface Firework {
  id: number
  x: number
  y: number
  color: string
  particles: { angle: number; distance: number }[]
}

const COLORS = ['#D9B66F', '#EFAFC0', '#F8DDE5', '#E7A0B1', '#F5E5B8', '#fff']

function FireworkDisplay() {
  const [fireworks, setFireworks] = useState<Firework[]>([])
  const idRef = useRef(0)

  useEffect(() => {
    const launch = () => {
      const fw: Firework = {
        id: idRef.current++,
        x: 20 + Math.random() * 60,
        y: 10 + Math.random() * 50,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        particles: Array.from({ length: 12 }, (_, i) => ({
          angle: (i / 12) * 360,
          distance: 40 + Math.random() * 60,
        })),
      }
      setFireworks(f => [...f.slice(-6), fw])
      setTimeout(() => setFireworks(f => f.filter(fw2 => fw2.id !== fw.id)), 1200)
    }
    const interval = setInterval(launch, 800)
    launch()
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {fireworks.map(fw => (
          <div
            key={fw.id}
            className="absolute"
            style={{ left: `${fw.x}%`, top: `${fw.y}%` }}
          >
            {fw.particles.map((p, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{ background: fw.color }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos((p.angle * Math.PI) / 180) * p.distance,
                  y: Math.sin((p.angle * Math.PI) / 180) * p.distance,
                  opacity: 0,
                  scale: 0,
                }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            ))}
            <motion.div
              className="absolute w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{ background: fw.color }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default function NewYearFinale() {
  const [revealed, setRevealed] = useState([false, false, false])

  useEffect(() => {
    const timers = CONTENT.newYear.lines.map((_, i) =>
      setTimeout(() => {
        setRevealed(r => {
          const next = [...r]
          next[i] = true
          return next
        })
      }, 800 + i * 1200)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section
      id="new-year"
      className="min-h-screen py-24 px-6 relative flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #F8DDE5 0%, #FFF3E8 60%, #FFF9F2 100%)' }}
    >
      <FireworkDisplay />

      {/* Background glow circles */}
      <div className="absolute top-20 left-1/4 w-72 h-72 rounded-full bg-rose-soft/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 rounded-full bg-gold-light/25 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: 'spring', stiffness: 150 }}
          className="mb-10"
        >
          <p className="font-vibes text-5xl md:text-6xl text-gold-champagne leading-tight mb-4">
            {CONTENT.newYear.heading}
          </p>
          <div className="flex justify-center gap-2 text-3xl">
            {['✨', '🎉', '💕', '🎊', '✨'].map((e, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                className="select-none"
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Lines reveal */}
        <div className="space-y-6 mb-12">
          {CONTENT.newYear.lines.map((line, i) => (
            <AnimatePresence key={i}>
              {revealed[i] && (
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, type: 'spring' }}
                  className="font-cormorant text-xl md:text-2xl text-[#5a3d47] italic leading-relaxed"
                >
                  {line}
                </motion.p>
              )}
            </AnimatePresence>
          ))}
        </div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="bg-white/70 rounded-3xl px-8 py-8 shadow-xl border border-gold-champagne/20 luxury-shadow"
        >
          <div className="flex justify-center gap-3 text-3xl mb-4">
            {['🌹', '💕', '🌹'].map((e, i) => (
              <motion.span
                key={i}
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                className="select-none"
              >
                {e}
              </motion.span>
            ))}
          </div>
          <p className="font-vibes text-4xl text-gold-champagne mb-2">{CONTENT.newYear.signature}</p>
          <p className="font-cormorant text-[#7a5c68] italic">Your Beb, forever and always ❤️</p>
        </motion.div>

        {/* Replay button */}
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="mt-10 px-7 py-3 rounded-full border border-gold-champagne/50 font-cormorant text-[#7a5c68] hover:bg-blush/50 transition-all"
        >
          ↑ Replay from the beginning
        </motion.button>

        {/* Bottom petal row */}
        <div className="flex justify-center gap-2 mt-10 text-2xl">
          {Array.from({ length: 11 }, (_, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
              className="select-none opacity-60"
            >
              {i % 2 === 0 ? '🌸' : '✨'}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
