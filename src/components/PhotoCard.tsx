import { useState } from 'react'
import { motion } from 'framer-motion'
import type { MediaFile } from '../types/media'

interface PhotoCardProps {
  media: MediaFile
  onClick: () => void
  variant?: 'default' | 'polaroid'
}

export default function PhotoCard({ media, onClick, variant = 'default' }: PhotoCardProps) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  if (variant === 'polaroid') {
    return (
      <motion.div
        onClick={onClick}
        whileHover={{ scale: 1.03, rotate: 1 }}
        className="cursor-pointer bg-white p-2 pb-8 shadow-md hover:shadow-xl transition-shadow"
        style={{ transform: `rotate(${(Math.random() - 0.5) * 4}deg)` }}
      >
        <div className="aspect-square overflow-hidden bg-blush relative">
          {!loaded && !error && (
            <div className="absolute inset-0 bg-blush animate-pulse" />
          )}
          {error ? (
            <div className="absolute inset-0 flex items-center justify-center text-2xl">🌸</div>
          ) : (
            <img
              src={media.thumbnailUrl}
              alt={media.alt}
              className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setLoaded(true)}
              onError={() => setError(true)}
              loading="lazy"
            />
          )}
        </div>
        <p className="text-center font-vibes text-gold-champagne text-sm mt-2 truncate px-1">{media.alt}</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-xl group relative border border-transparent hover:border-gold-champagne/30 transition-all"
    >
      <div className="aspect-[4/3] bg-blush relative overflow-hidden">
        {!loaded && !error && (
          <div className="absolute inset-0 bg-gradient-to-br from-blush to-peach animate-pulse" />
        )}
        {error ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-[#7a5c68]/50 gap-2">
            <span className="text-3xl">🌸</span>
            <span className="text-xs font-inter">Image unavailable</span>
          </div>
        ) : (
          <img
            src={media.thumbnailUrl}
            alt={media.alt}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            loading="lazy"
          />
        )}
        {media.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center">
              <span className="text-gold-champagne ml-1">▶</span>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  )
}
