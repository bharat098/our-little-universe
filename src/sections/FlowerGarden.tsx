import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONTENT } from '../config/content'

const FLOWERS = ['🌹', '🌸', '🌺', '🌷', '💐', '🌼', '🌻']
const BUTTERFLY_POSITIONS = [
  { top: '15%', left: '10%' },
  { top: '25%', right: '12%' },
  { top: '60%', left: '8%' },
  { top: '70%', right: '15%' },
]

function Sparkle({ style }: { style: React.CSSProperties }) {
  return (
    <motion.span
      className="absolute text-xs select-none pointer-events-none"
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      style={{ ...style, color: '#D9B66F' } as any}
      animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5], rotate: [0, 180] }}
      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: Math.random() * 2 }}
    >
      ✦
    </motion.span>
  )
}

export default function FlowerGarden() {
  const [bloomed, setBloomed] = useState(false)
  const [bouquetSent, setBouquetSent] = useState(false)

  const sendBouquet = () => {
    setBloomed(true)
    setBouquetSent(true)
  }

  const sparklePositions = [
    { top: '20%', left: '30%' }, { top: '40%', left: '60%' },
    { top: '70%', left: '20%' }, { top: '15%', right: '25%' },
    { top: '55%', right: '30%' }, { top: '80%', left: '50%' },
  ]

  return (
    <section
      id="garden"
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFF9F2 0%, #F8DDE5 40%, #FFF3E8 100%)' }}
    >
      {/* Butterflies */}
      {BUTTERFLY_POSITIONS.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl pointer-events-none select-none"
          style={pos}
          animate={{
            x: [0, 40 * (i % 2 === 0 ? 1 : -1), 0],
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 6 + i * 1.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
        >
          🦋
        </motion.div>
      ))}

      {/* Sparkles */}
      {sparklePositions.map((pos, i) => (
        <Sparkle key={i} style={{ ...pos, fontSize: '14px' } as React.CSSProperties} />
      ))}

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-vibes text-5xl text-gold-champagne mb-2">The Flower Garden</p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-20 bg-rose-soft/40" />
            <span className="text-2xl">🌸</span>
            <div className="h-px w-20 bg-rose-soft/40" />
          </div>
        </motion.div>

        {/* Central bouquet */}
        <div className="flex flex-col items-center gap-8">
          <motion.div
            className="relative flex items-end justify-center"
            style={{ height: '200px', width: '300px' }}
          >
            {FLOWERS.map((f, i) => {
              const angle = (i / FLOWERS.length) * 360
              const radius = bloomed ? 80 : 10
              const x = Math.cos((angle * Math.PI) / 180) * radius
              const y = Math.sin((angle * Math.PI) / 180) * radius * 0.5
              return (
                <motion.span
                  key={i}
                  className="absolute text-4xl select-none"
                  style={{ bottom: '50%', left: '50%' }}
                  animate={{
                    x: bloomed ? x : 0,
                    y: bloomed ? y - 20 : 0,
                    scale: bloomed ? [1, 1.3, 1] : 1,
                    rotate: bloomed ? angle : 0,
                  }}
                  transition={{
                    duration: 1,
                    delay: i * 0.08,
                    type: 'spring',
                    stiffness: 200,
                  }}
                >
                  {f}
                </motion.span>
              )
            })}
            {/* Center flower */}
            <motion.span
              className="absolute text-5xl select-none z-10"
              style={{ bottom: '50%', left: '50%', transform: 'translate(-50%, 50%)' }}
              animate={bloomed ? { scale: [1, 1.4, 1.1] } : {}}
              transition={{ duration: 0.8 }}
            >
              💐
            </motion.span>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-lg text-center"
          >
            <div className="bg-white/70 rounded-2xl px-8 py-6 shadow-md border border-gold-champagne/20">
              <p className="font-cormorant text-[1.2rem] italic text-[#5a3d47] leading-relaxed">
                "{CONTENT.flowerGarden.quote}"
              </p>
              <p className="font-vibes text-xl text-rose-pink mt-3">— Beb ❤️</p>
            </div>
          </motion.div>

          {/* Action button */}
          <AnimatePresence mode="wait">
            {!bouquetSent ? (
              <motion.button
                key="send"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={sendBouquet}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-soft to-rose-pink text-white font-cormorant text-lg shadow-md hover:shadow-lg transition-all"
              >
                🌸 Bloom the Bouquet
              </motion.button>
            ) : (
              <motion.div
                key="bloomed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <p className="font-vibes text-3xl text-gold-champagne">Every flower, with love 💕</p>
                <button
                  onClick={() => { setBloomed(false); setBouquetSent(false) }}
                  className="mt-3 font-inter text-sm text-[#7a5c68]/60 hover:text-[#7a5c68] underline"
                >
                  reset garden
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom flower row */}
        <div className="flex justify-center gap-3 mt-12 text-2xl">
          {['🌸', '🌺', '🌹', '💐', '🌷', '🌼', '🌻', '🌷', '🌹', '🌺', '🌸'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
              className="select-none"
            >
              {e}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
