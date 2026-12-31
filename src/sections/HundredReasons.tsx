import { useState } from 'react'
import { motion } from 'framer-motion'
import { CONTENT } from '../config/content'

function ReasonCard({ number, reason }: { number: number; reason: string }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className="perspective cursor-pointer"
      style={{ height: '120px' }}
      onClick={() => setFlipped(f => !f)}
    >
      <div className={`card-inner ${flipped ? 'flipped' : ''}`}>
        {/* Front */}
        <div className="card-face bg-gradient-to-br from-blush to-cream border border-rose-soft/30 flex flex-col items-center justify-center gap-1 shadow-sm">
          <span className="font-vibes text-2xl text-gold-champagne">{number}</span>
          <span className="text-rose-soft text-xs">tap to reveal</span>
          <span className="text-rose-soft text-sm">🌸</span>
        </div>

        {/* Back */}
        <div className="card-face card-back bg-gradient-to-br from-rose-soft/20 to-blush border border-gold-champagne/20 flex items-center justify-center p-3 shadow-sm">
          <p className="font-cormorant text-[#3d2c35] text-xs text-center leading-snug">
            {reason}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function HundredReasons() {
  return (
    <section
      id="reasons"
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, #FFF3E8 0%, #F8DDE5 30%, #FFF9F2 100%)' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="font-vibes text-6xl text-gold-champagne mb-2">100 Reasons I Love You</p>
          <p className="font-cormorant text-lg italic text-[#7a5c68]">
            Tap each card to reveal a reason 🌸
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-20 bg-rose-soft/40" />
            <span className="text-rose-soft">❤</span>
            <div className="h-px w-20 bg-rose-soft/40" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2"
        >
          {CONTENT.reasons.map((reason, i) => (
            <ReasonCard key={i} number={i + 1} reason={reason} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="font-vibes text-3xl text-rose-pink">...and a million more reasons too 💕</p>
        </motion.div>
      </div>
    </section>
  )
}
