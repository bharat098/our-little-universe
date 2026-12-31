import { motion } from 'framer-motion'
import { CONTENT } from '../config/content'

function RoseCorner({ className }: { className?: string }) {
  return (
    <span className={`absolute text-2xl text-rose-soft/60 select-none ${className}`}>
      🌹
    </span>
  )
}

export default function LoveLetter() {
  return (
    <section
      id="letter"
      className="py-24 px-6 relative"
      style={{ background: 'linear-gradient(180deg, #FFF9F2 0%, #FFF3E8 50%, #FFF9F2 100%)' }}
    >
      {/* Background ornaments */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl text-rose-soft/10 font-vibes select-none">Love</div>
        <div className="absolute bottom-20 right-10 text-6xl text-rose-soft/10 font-vibes select-none">Always</div>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-vibes text-5xl text-gold-champagne mb-2">A Letter For You</p>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-rose-soft/50" />
            <span className="text-rose-soft">❤</span>
            <div className="h-px w-16 bg-rose-soft/50" />
          </div>
        </motion.div>

        {/* Letter card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative bg-cream rounded-2xl luxury-shadow overflow-hidden"
          style={{ border: '1px solid rgba(217,182,111,0.3)' }}
        >
          {/* Gold top bar */}
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold-champagne to-transparent" />

          <div className="p-10 md:p-14 relative">
            <RoseCorner className="top-6 left-6" />
            <RoseCorner className="top-6 right-6" />
            <RoseCorner className="bottom-6 left-6" />
            <RoseCorner className="bottom-6 right-6" />

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-vibes text-3xl text-gold-champagne mb-8"
            >
              {CONTENT.loveLetter.greeting}
            </motion.p>

            {/* Paragraphs */}
            <div className="space-y-5">
              {CONTENT.loveLetter.paragraphs.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.7 }}
                  className="font-cormorant text-[1.1rem] leading-relaxed text-[#5a3d47]"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Closing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-10 text-right"
            >
              <p className="font-cormorant text-[#7a5c68] italic mb-1">{CONTENT.loveLetter.closing}</p>
              <p className="font-vibes text-2xl text-gold-champagne">{CONTENT.loveLetter.signature}</p>
            </motion.div>

            {/* Wax seal */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 w-12 h-12"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-soft to-rose-pink flex items-center justify-center shadow-md border border-gold-champagne/30 text-gold-champagne text-xl">
                ❤
              </div>
            </motion.div>
          </div>

          {/* Gold bottom bar */}
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold-champagne to-transparent" />
        </motion.div>

        {/* Decorative flowers below */}
        <div className="flex justify-center gap-4 mt-8 text-2xl">
          {['🌸', '🌺', '🌹', '🌺', '🌸'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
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
