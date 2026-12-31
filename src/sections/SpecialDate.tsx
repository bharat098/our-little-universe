import { motion } from 'framer-motion'
import { CONTENT } from '../config/content'

const DAYS = Array.from({ length: 28 }, (_, i) => i + 1)

export default function SpecialDate() {
  return (
    <section
      id="special-date"
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FFF3E8 0%, #F8DDE5 50%, #FFF9F2 100%)' }}
    >
      {/* Background ornaments */}
      <div className="absolute top-10 left-10 text-6xl opacity-10 select-none">💝</div>
      <div className="absolute bottom-10 right-10 text-6xl opacity-10 select-none">💝</div>
      <div className="absolute top-1/3 left-5 w-32 h-32 rounded-full bg-rose-soft/10 blur-2xl" />
      <div className="absolute bottom-1/3 right-5 w-40 h-40 rounded-full bg-gold-light/20 blur-2xl" />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="font-vibes text-5xl text-gold-champagne mb-4">Our Special Day</p>
          <h2 className="font-playfair text-2xl md:text-3xl text-[#3d2c35] leading-tight italic">
            "Some dates are just dates. February 5 is OURS."
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12 justify-center">
          {/* Animated calendar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden w-72 luxury-shadow"
            style={{ border: '1px solid rgba(217,182,111,0.3)' }}
          >
            {/* Calendar header */}
            <div className="bg-gradient-to-r from-rose-soft to-rose-pink py-4 px-6 text-center">
              <p className="font-playfair text-xl text-white">February</p>
              <p className="font-inter text-sm text-white/80">2026</p>
            </div>

            {/* Day names */}
            <div className="grid grid-cols-7 bg-blush/50">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                <div key={d} className="text-center py-2 font-inter text-xs text-[#7a5c68] font-medium">
                  {d}
                </div>
              ))}
            </div>

            {/* Days grid — February 2026 starts on Sunday */}
            <div className="grid grid-cols-7 p-3 gap-1">
              {DAYS.map(day => {
                const isSpecial = day === CONTENT.specialDate.day
                return (
                  <motion.div
                    key={day}
                    animate={isSpecial ? {
                      scale: [1, 1.15, 1],
                    } : {}}
                    transition={isSpecial ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : {}}
                    className={`relative flex items-center justify-center w-8 h-8 rounded-full font-inter text-sm mx-auto transition-all ${
                      isSpecial
                        ? 'bg-gradient-to-br from-rose-soft to-rose-pink text-white font-bold shadow-md'
                        : 'text-[#7a5c68] hover:bg-blush'
                    }`}
                  >
                    {day}
                    {isSpecial && (
                      <motion.span
                        className="absolute -top-1 -right-1 text-gold-champagne text-xs"
                        animate={{ rotate: [0, 20, -20, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ❤
                      </motion.span>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-sm text-center md:text-left"
          >
            <div className="text-5xl mb-6 text-center md:text-left">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block"
              >
                💕
              </motion.span>
            </div>
            <div className="bg-white/80 rounded-2xl p-6 shadow-md border border-gold-champagne/20">
              <p className="font-cormorant text-[1.1rem] text-[#5a3d47] leading-relaxed italic">
                "{CONTENT.specialDate.message}"
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="h-px flex-1 bg-rose-soft/30" />
                <span className="text-rose-soft">🌹</span>
                <div className="h-px flex-1 bg-rose-soft/30" />
              </div>
              <p className="font-vibes text-2xl text-gold-champagne mt-3 text-right">— Your Beb</p>
            </div>
          </motion.div>
        </div>

        {/* Decorative roses */}
        <div className="flex justify-center gap-6 mt-12 text-3xl">
          {['🌹', '💝', '🌹', '💝', '🌹'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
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
