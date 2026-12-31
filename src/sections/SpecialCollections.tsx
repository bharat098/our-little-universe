import { motion } from 'framer-motion'
import type { MediaManifest } from '../types/media'

interface Props {
  manifest: MediaManifest | null
}

const COLLECTIONS = [
  {
    id: 'birthday-hers',
    title: "Amrita's Birthday",
    subtitle: 'May 4 ❤️',
    emoji: '🎂',
    decoration: ['🌸', '🎀', '💕', '✨'],
    bg: 'from-rose-50 to-blush',
    border: 'border-rose-soft/30',
    accent: '#E7A0B1',
    monthAnchor: '#month-may',
  },
  {
    id: 'birthday-mine',
    title: "Beb's Birthday",
    subtitle: 'August 6 🎉',
    emoji: '🎉',
    decoration: ['🥂', '🎈', '✨', '🎊'],
    bg: 'from-amber-50 to-gold-light/30',
    border: 'border-gold-champagne/30',
    accent: '#D9B66F',
    monthAnchor: '#month-august',
  },
  {
    id: 'pondicherry',
    title: 'Pondicherry Diaries',
    subtitle: 'January Adventures',
    emoji: '🧭',
    decoration: ['🌊', '🏖️', '🗺️', '⚓'],
    bg: 'from-sky-50 to-cyan-50',
    border: 'border-sky-200/50',
    accent: '#7cb9d4',
    monthAnchor: '#month-january',
  },
  {
    id: 'diwali',
    title: 'Diwali Memories',
    subtitle: 'November ✨',
    emoji: '🪔',
    decoration: ['✨', '🌟', '💛', '🪔'],
    bg: 'from-amber-50 to-yellow-50',
    border: 'border-amber-200/50',
    accent: '#D97706',
    monthAnchor: '#month-november',
  },
  {
    id: 'holi',
    title: 'Holi Memories',
    subtitle: 'March Colours',
    emoji: '🎨',
    decoration: ['🌈', '💜', '🩷', '💛'],
    bg: 'from-purple-50 to-pink-50',
    border: 'border-purple-200/50',
    accent: '#a855f7',
    monthAnchor: '#month-march',
  },
]

function getPhotoCount(manifest: MediaManifest | null, specialType: string): number {
  if (!manifest) return 0
  for (const month of manifest.months) {
    for (const col of month.collections) {
      if (col.specialType === specialType) return col.media.length
    }
  }
  return 0
}

export default function SpecialCollections({ manifest }: Props) {
  const scrollTo = (anchor: string) => {
    const el = document.querySelector(anchor)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="collections"
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, #FFF3E8 0%, #F8DDE5 50%, #FFF9F2 100%)' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="font-vibes text-5xl text-gold-champagne mb-2">Special Memories</p>
          <p className="font-cormorant text-lg italic text-[#7a5c68]">The moments that deserve their own chapter</p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-20 bg-gold-champagne/30" />
            <span className="text-gold-champagne">✦</span>
            <div className="h-px w-20 bg-gold-champagne/30" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTIONS.map((col, i) => {
            const count = getPhotoCount(manifest, col.id)
            return (
              <motion.button
                key={col.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo(col.monthAnchor)}
                className={`text-left rounded-2xl bg-gradient-to-br ${col.bg} border ${col.border} p-6 shadow-md hover:shadow-xl transition-all group`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl group-hover:scale-110 transition-transform">{col.emoji}</span>
                  <div className="flex gap-1 text-sm">
                    {col.decoration.map((d, di) => (
                      <span key={di} className="opacity-60">{d}</span>
                    ))}
                  </div>
                </div>
                <h3 className="font-playfair text-xl text-[#3d2c35] mb-1">{col.title}</h3>
                <p className="font-cormorant text-sm italic text-[#7a5c68] mb-3">{col.subtitle}</p>
                {count > 0 && (
                  <p className="font-inter text-xs text-[#7a5c68]/60">
                    {count} {count === 1 ? 'photo' : 'photos'}
                  </p>
                )}
                <div className="mt-4 flex items-center gap-1 text-xs font-inter" style={{ color: col.accent }}>
                  <span>View memories</span>
                  <span>→</span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
