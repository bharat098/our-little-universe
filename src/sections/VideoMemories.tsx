import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import Lightbox from '../components/Lightbox'
import type { MediaManifest, MediaFile } from '../types/media'

interface Props {
  manifest: MediaManifest | null
}

export default function VideoMemories({ manifest }: Props) {
  const [lightbox, setLightbox] = useState<{ media: MediaFile[]; index: number } | null>(null)

  if (!manifest) return null

  const videos: MediaFile[] = manifest.months.flatMap(m => [
    ...m.media.filter(f => f.type === 'video'),
    ...m.collections.flatMap(c => c.media.filter(f => f.type === 'video')),
  ])

  if (videos.length === 0) return null

  return (
    <section
      id="videos"
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, #FFF9F2 0%, #FFF3E8 100%)' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="font-vibes text-5xl text-gold-champagne mb-2">Video Memories</p>
          <p className="font-cormorant text-lg italic text-[#7a5c68]">Moments that move</p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-20 bg-rose-soft/40" />
            <span className="text-rose-soft">🎬</span>
            <div className="h-px w-20 bg-rose-soft/40" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {videos.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gold-champagne/20"
              onClick={() => setLightbox({ media: videos, index: i })}
            >
              {/* Video thumbnail */}
              <div className="aspect-video bg-gradient-to-br from-blush to-peach relative">
                <video
                  src={v.url}
                  className="w-full h-full object-cover opacity-80"
                  preload="metadata"
                  muted
                />
                {/* Play overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg"
                  >
                    <Play size={22} className="text-gold-champagne ml-1" fill="#D9B66F" />
                  </motion.div>
                </div>
              </div>
              {/* Caption */}
              <div className="bg-cream px-4 py-3 border-t border-gold-champagne/10">
                <p className="font-cormorant text-[#5a3d47] text-sm truncate">{v.alt || v.filename}</p>
                <p className="font-inter text-[#7a5c68]/50 text-xs mt-0.5">{v.month}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {lightbox && (
        <Lightbox
          media={lightbox.media}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onNext={() => setLightbox(l => l && l.index < l.media.length - 1 ? { ...l, index: l.index + 1 } : l)}
          onPrev={() => setLightbox(l => l && l.index > 0 ? { ...l, index: l.index - 1 } : l)}
        />
      )}
    </section>
  )
}
