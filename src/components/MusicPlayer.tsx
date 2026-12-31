import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, Play, Pause, Volume2, VolumeX, X } from 'lucide-react'

const MUSIC_SRC = '/music/background.mp3'

export default function MusicPlayer() {
  const [expanded, setExpanded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [available, setAvailable] = useState(true)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio(MUSIC_SRC)
    audio.loop = true
    audio.volume = volume
    audio.onerror = () => setAvailable(false)
    audioRef.current = audio
    return () => { audio.pause(); audio.src = '' }
  }, [])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : volume
  }, [volume, muted])

  const togglePlay = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.play().catch(() => setAvailable(false))
      setPlaying(true)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="bg-white rounded-2xl shadow-xl border border-rose-soft/30 p-4 w-56"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-vibes text-lg text-gold-champagne">Music</span>
              <button onClick={() => setExpanded(false)} className="text-[#7a5c68]/60 hover:text-[#7a5c68]">
                <X size={14} />
              </button>
            </div>
            {!available ? (
              <p className="text-xs font-inter text-[#7a5c68]/70 text-center leading-relaxed">
                Add a romantic MP3 to<br />
                <code className="text-gold-champagne">public/music/background.mp3</code>
              </p>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-3">
                  <button
                    onClick={togglePlay}
                    className="w-9 h-9 rounded-full bg-blush flex items-center justify-center text-[#7a5c68] hover:bg-rose-soft transition"
                  >
                    {playing ? <Pause size={15} /> : <Play size={15} />}
                  </button>
                  {playing && (
                    <div className="flex items-end gap-0.5 h-5">
                      <div className="eq-bar h-3" />
                      <div className="eq-bar h-5" />
                      <div className="eq-bar h-4" />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setMuted(m => !m)} className="text-[#7a5c68]/60 hover:text-gold-champagne transition">
                    {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={muted ? 0 : volume}
                    onChange={e => { setVolume(Number(e.target.value)); setMuted(false) }}
                    className="flex-1 accent-gold-champagne"
                  />
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setExpanded(e => !e)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full bg-gradient-to-br from-blush to-rose-soft shadow-lg border border-gold-champagne/30 flex items-center justify-center text-[#7a5c68] relative overflow-hidden"
      >
        {playing ? (
          <div className="flex items-end gap-0.5 h-5">
            <div className="eq-bar h-3" style={{ animationDelay: '0s' }} />
            <div className="eq-bar h-5" style={{ animationDelay: '0.15s' }} />
            <div className="eq-bar h-4" style={{ animationDelay: '0.3s' }} />
          </div>
        ) : (
          <Music size={18} />
        )}
      </motion.button>
    </div>
  )
}
