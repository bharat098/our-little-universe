import { useState } from 'react'
import { motion } from 'framer-motion'
import PhotoCard from '../components/PhotoCard'
import EmptyMonth from '../components/EmptyMonth'
import Lightbox from '../components/Lightbox'
import type { MediaManifest, MediaFile, CollectionData } from '../types/media'

interface Props {
  manifest: MediaManifest | null
}

const MONTH_EMOJIS: Record<string, string> = {
  January: '🎊', February: '💝', March: '🌈', April: '🌸',
  May: '🎂', June: '☀️', July: '🌊', August: '🎉',
  September: '🍂', October: '🧡', November: '✨', December: '❄️',
}

const COLLECTION_STYLES: Record<string, { bg: string; accent: string; emoji: string }> = {
  'birthday-hers': { bg: 'from-blush to-peach', accent: 'text-rose-pink', emoji: '🎂' },
  'birthday-mine': { bg: 'from-gold-light to-cream', accent: 'text-gold-champagne', emoji: '🎉' },
  'pondicherry': { bg: 'from-sky-50 to-blue-50', accent: 'text-blue-400', emoji: '🧭' },
  'diwali': { bg: 'from-amber-50 to-yellow-50', accent: 'text-amber-500', emoji: '🪔' },
  'holi': { bg: 'from-pink-50 to-purple-50', accent: 'text-purple-400', emoji: '🎨' },
}

function CollectionSection({ collection, onOpen }: {
  collection: CollectionData
  onOpen: (media: MediaFile[], index: number) => void
}) {
  const style = collection.specialType
    ? COLLECTION_STYLES[collection.specialType]
    : { bg: 'from-blush to-cream', accent: 'text-rose-soft', emoji: '📸' }

  return (
    <div className={`rounded-2xl bg-gradient-to-br ${style.bg} p-6 mb-6`}>
      <div className="flex items-center gap-3 mb-5">
        <span className="text-2xl">{style.emoji}</span>
        <h4 className={`font-playfair text-xl ${style.accent}`}>{collection.name}</h4>
        <span className="font-inter text-xs text-[#7a5c68]/50 ml-auto">{collection.media.filter(m => m.type === 'image').length} photos</span>
      </div>
      {collection.media.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {collection.media.map((m, idx) => (
            <PhotoCard key={m.id} media={m} onClick={() => onOpen(collection.media, idx)} />
          ))}
        </div>
      ) : (
        <p className="font-cormorant italic text-[#7a5c68]/60 text-center py-4">No media found in this collection</p>
      )}
    </div>
  )
}

export default function YearInPhotographs({ manifest }: Props) {
  const [lightbox, setLightbox] = useState<{ media: MediaFile[]; index: number } | null>(null)

  if (!manifest) return null

  const openLightbox = (media: MediaFile[], index: number) => setLightbox({ media, index })
  const closeLightbox = () => setLightbox(null)
  const nextMedia = () => setLightbox(l => l && l.index < l.media.length - 1 ? { ...l, index: l.index + 1 } : l)
  const prevMedia = () => setLightbox(l => l && l.index > 0 ? { ...l, index: l.index - 1 } : l)

  return (
    <section
      id="memories"
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, #FFF9F2 0%, #FFF3E8 100%)' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-vibes text-5xl text-gold-champagne mb-2">Our Year in Photographs</p>
          <p className="font-cormorant text-lg italic text-[#7a5c68]">Every month, a new chapter. Every photo, a memory.</p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-20 bg-rose-soft/40" />
            <span className="text-rose-soft text-xl">✿</span>
            <div className="h-px w-20 bg-rose-soft/40" />
          </div>
        </motion.div>

        {/* Months */}
        <div className="space-y-20">
          {manifest.months.map((month, mi) => (
            <motion.div
              key={month.name}
              id={`month-${month.name.toLowerCase()}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              {/* Month header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blush to-rose-soft text-white font-playfair text-lg shadow-md">
                  {String(mi + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-playfair text-3xl text-[#3d2c35]">
                    {month.name} {MONTH_EMOJIS[month.name]}
                  </h3>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-rose-soft/30 to-transparent ml-2" />
              </div>

              {!month.hasMedia ? (
                <EmptyMonth month={month.name} />
              ) : (
                <div className="space-y-6">
                  {/* Root-level photos (not in collections) */}
                  {month.media.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {month.media.map((m, idx) => (
                        <PhotoCard key={m.id} media={m} onClick={() => openLightbox(month.media, idx)} />
                      ))}
                    </div>
                  )}

                  {/* Collections */}
                  {month.collections.map(col => (
                    <CollectionSection
                      key={col.name}
                      collection={col}
                      onOpen={openLightbox}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {lightbox && (
        <Lightbox
          media={lightbox.media}
          index={lightbox.index}
          onClose={closeLightbox}
          onNext={nextMedia}
          onPrev={prevMedia}
        />
      )}
    </section>
  )
}
