import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Stage = 'idle' | 'opening' | 'open'

export default function CinematicOpening() {
  const [stage, setStage] = useState<Stage>('idle')
  const [showText1, setShowText1] = useState(false)
  const [showText2, setShowText2] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowText1(true), 1200)
    const t2 = setTimeout(() => setShowText2(true), 2400)
    const t3 = setTimeout(() => setShowButton(true), 3400)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  const handleOpen = () => {
    setStage('opening')
    setTimeout(() => {
      setStage('open')
      setTimeout(() => {
        const next = document.getElementById('letter')
        if (next) next.scrollIntoView({ behavior: 'smooth' })
      }, 800)
    }, 1200)
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #F8DDE5 0%, #FFF3E8 50%, #FFF9F2 100%)' }}
    >
      {/* Decorative circles */}
      <div className="absolute top-20 left-16 w-64 h-64 rounded-full bg-rose-soft/10 blur-3xl" />
      <div className="absolute bottom-20 right-16 w-80 h-80 rounded-full bg-gold-light/20 blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-blush/20 blur-2xl" />

      {/* Floating roses */}
      {['🌹', '🌸', '✿', '🌺', '❀'].map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl pointer-events-none"
          style={{
            top: `${10 + i * 15}%`,
            left: i % 2 === 0 ? `${5 + i * 3}%` : `${75 + i * 2}%`,
          }}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl">
        {/* Envelope */}
        <motion.div
          className="mb-10 relative"
          animate={stage === 'opening' ? { scale: 1.05 } : {}}
          transition={{ duration: 0.5 }}
        >
          <svg width="180" height="140" viewBox="0 0 180 140" className="drop-shadow-xl">
            {/* Envelope body */}
            <rect x="10" y="40" width="160" height="90" rx="6" fill="#FFF3E8" stroke="#D9B66F" strokeWidth="1.5" />
            {/* Envelope flap - rotates when opening */}
            <motion.path
              d="M10 40 L90 85 L170 40 Z"
              fill="#F8DDE5"
              stroke="#D9B66F"
              strokeWidth="1.5"
              animate={stage !== 'idle' ? { rotateX: -160, originY: 0 } : {}}
              style={{ transformOrigin: '90px 40px' }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
            {/* V crease lines */}
            <line x1="10" y1="130" x2="90" y2="85" stroke="#D9B66F" strokeWidth="1" opacity="0.5" />
            <line x1="170" y1="130" x2="90" y2="85" stroke="#D9B66F" strokeWidth="1" opacity="0.5" />
            {/* Wax seal */}
            <motion.circle
              cx="90"
              cy="90"
              r="16"
              fill="#E7A0B1"
              stroke="#D9B66F"
              strokeWidth="1.5"
              animate={stage === 'idle' ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <text x="90" y="95" textAnchor="middle" fontSize="14" fill="#D9B66F" fontFamily="serif">❤</text>
          </svg>

          {/* Letter revealed */}
          <AnimatePresence>
            {stage === 'open' && (
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: -20, opacity: 1 }}
                className="absolute left-1/2 -translate-x-1/2 top-4 bg-cream border border-gold-champagne/30 rounded px-4 py-2 shadow-lg whitespace-nowrap font-vibes text-gold-champagne text-lg"
              >
                A letter for you ❤️
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Text lines */}
        <AnimatePresence>
          {showText1 && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="font-vibes text-4xl md:text-5xl text-[#3d2c35] mb-4 leading-tight"
            >
              Somewhere in this beautiful universe, I found you...
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showText2 && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="font-playfair text-xl md:text-2xl text-[#7a5c68] mb-10 italic"
            >
              Amrita, this little world is made just for you.
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showButton && stage === 'idle' && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={handleOpen}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 rounded-full font-cormorant text-lg tracking-widest text-[#3d2c35] bg-gradient-to-r from-blush to-peach border border-gold-champagne/50 shadow-lg hover:shadow-xl transition-all"
            >
              Open Your Surprise ❤️
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#7a5c68]/50 font-inter text-xs tracking-widest uppercase flex flex-col items-center gap-1"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span>scroll</span>
        <span>↓</span>
      </motion.div>
    </section>
  )
}
