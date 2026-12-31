import { motion, AnimatePresence } from 'framer-motion'
import FloatingPetals from './components/FloatingPetals'
import Navigation from './components/Navigation'
import MusicPlayer from './components/MusicPlayer'
import CinematicOpening from './sections/CinematicOpening'
import LoveLetter from './sections/LoveLetter'
import YearInPhotographs from './sections/YearInPhotographs'
import SpecialCollections from './sections/SpecialCollections'
import VideoMemories from './sections/VideoMemories'
import SpecialDate from './sections/SpecialDate'
import HundredReasons from './sections/HundredReasons'
import FlowerGarden from './sections/FlowerGarden'
import NewYearFinale from './sections/NewYearFinale'
import { useManifest } from './hooks/useManifest'

function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at center, #F8DDE5, #FFF9F2)' }}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-6xl mb-6 select-none"
      >
        🌹
      </motion.div>
      <p className="font-vibes text-4xl text-gold-champagne mb-2">Our Little Universe</p>
      <p className="font-cormorant italic text-[#7a5c68] text-lg">Loading your memories...</p>
      <div className="flex gap-2 mt-6">
        {[0, 0.2, 0.4].map(d => (
          <motion.div
            key={d}
            className="w-2 h-2 rounded-full bg-rose-soft"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: d }}
          />
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const { manifest, loading, error } = useManifest()

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <LoadingScreen />
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <FloatingPetals />
          <Navigation />
          <MusicPlayer />

          <main>
            <CinematicOpening />
            <LoveLetter />
            <YearInPhotographs manifest={manifest} />
            <SpecialCollections manifest={manifest} />
            <VideoMemories manifest={manifest} />
            <SpecialDate />
            <HundredReasons />
            <FlowerGarden />
            <NewYearFinale />
          </main>

          {error && (
            <div className="fixed bottom-4 left-4 bg-white border border-rose-soft/30 rounded-xl px-4 py-3 shadow-lg text-sm font-inter text-[#7a5c68] z-40 max-w-xs">
              <p className="font-semibold mb-1">Photos not loaded</p>
              <p className="text-xs opacity-70">Run <code className="bg-blush/50 px-1 rounded">npm run dev</code> to generate the media manifest</p>
            </div>
          )}
        </motion.div>
      )}
    </>
  )
}
