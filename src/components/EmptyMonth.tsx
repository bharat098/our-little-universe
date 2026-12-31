import { motion } from 'framer-motion'

interface EmptyMonthProps {
  month: string
}

const MESSAGES: Record<string, string> = {
  February: 'February holds its breath, waiting for memories to fill it...',
  June: 'June is quietly waiting for its chapter to be written...',
  July: 'July dreams of the moments yet to come...',
  default: 'This month is waiting for its memories...',
}

export default function EmptyMonth({ month }: EmptyMonthProps) {
  const message = MESSAGES[month] || MESSAGES.default

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl bg-gradient-to-br from-blush/30 to-cream/50 border border-rose-soft/20 p-10 flex flex-col items-center gap-4 text-center"
    >
      <div className="text-5xl animate-float">🌷</div>
      <p className="font-cormorant italic text-[#7a5c68] text-lg leading-relaxed max-w-sm">
        {message}
      </p>
      <div className="flex gap-2 text-rose-soft text-sm">
        <span>✦</span><span>✦</span><span>✦</span>
      </div>
    </motion.div>
  )
}
