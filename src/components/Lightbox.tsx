import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { MediaFile } from '../types/media'

interface LightboxProps {
  media: MediaFile[]
  index: number
  onClose: () => void
  onNext: () => void
  onPrev: () => void
}

export default function Lightbox({ media, index, onClose, onNext, onPrev }: LightboxProps) {
  const current = media[index]

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') onPrev()
    },
    [onClose, onNext, onPrev]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [handleKey])

  if (!current) return null

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center"
        onClick={onClose}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-white/80 hover:text-white bg-white/10 rounded-full transition"
        >
          <X size={22} />
        </button>

        {/* Prev */}
        {media.length > 1 && (
          <button
            onClick={e => { e.stopPropagation(); onPrev() }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 text-white/80 hover:text-white bg-white/10 rounded-full transition"
          >
            <ChevronLeft size={28} />
          </button>
        )}

        {/* Media */}
        <motion.div
          key={current.id}
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-5xl max-h-[85vh] w-full flex flex-col items-center px-16"
          onClick={e => e.stopPropagation()}
        >
          {current.type === 'image' ? (
            <img
              src={current.url}
              alt={current.alt}
              className="max-w-full max-h-[78vh] object-contain rounded-lg shadow-2xl"
            />
          ) : (
            <video
              src={current.url}
              controls
              className="max-w-full max-h-[78vh] rounded-lg shadow-2xl"
              autoPlay
            />
          )}
          <p className="mt-3 text-white/70 font-cormorant text-base italic text-center">
            {current.alt || current.filename}
          </p>
        </motion.div>

        {/* Next */}
        {media.length > 1 && (
          <button
            onClick={e => { e.stopPropagation(); onNext() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 text-white/80 hover:text-white bg-white/10 rounded-full transition"
          >
            <ChevronRight size={28} />
          </button>
        )}

        {/* Counter */}
        {media.length > 1 && (
          <span className="absolute bottom-4 text-white/50 font-inter text-xs">
            {index + 1} / {media.length}
          </span>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
