'use client'
import { motion } from 'framer-motion'
import { Sparkles, Play } from 'lucide-react'
import Link from 'next/link'

const floatingCards = [
  { text: '📝 Photosynthesis Notes', color: 'bg-yellow-200 text-gray-800', delay: 0, x: '-220px', y: '-60px' },
  { text: '🎯 Newton\'s Laws Quiz', color: 'bg-pink-200 text-gray-800', delay: 0.5, x: '220px', y: '-80px' },
  { text: '⚡ 5-Mark Answer Ready', color: 'bg-green-200 text-gray-800', delay: 1, x: '-200px', y: '80px' },
  { text: '🤖 AI Summary Done!', color: 'bg-blue-200 text-gray-800', delay: 1.5, x: '210px', y: '90px' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950 pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-gray-950 to-indigo-900/30" />

      <motion.div
        className="absolute top-20 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-1/4 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.6, 0.3, 0.6] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {floatingCards.map((card, i) => (
        <motion.div
          key={i}
          className={`absolute hidden lg:block ${card.color} text-sm font-medium px-4 py-2 rounded-lg shadow-xl z-10`}
          style={{ left: '50%', top: '50%', marginLeft: card.x, marginTop: card.y }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -10, 0] }}
          transition={{
            opacity: { delay: card.delay, duration: 0.6 },
            y: { delay: card.delay, duration: 3, repeat: Infinity, ease: 'easeInOut' }
          }}
        >
          {card.text}
        </motion.div>
      ))}

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-purple-300 mb-8"
        >
          <Sparkles className="w-4 h-4" />
          AI-Powered Study Assistant
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Transform Long Lectures
          <span className="block gradient-text">&amp; PDFs into Smart</span>
          Exam Notes
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl text-gray-400 max-w-2xl mx-auto mb-10"
        >
          AI-powered study assistant for quick revision, smart summaries,
          quizzes, and handwritten notes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/signup"
            className="px-8 py-4 rounded-xl gradient-bg text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-purple-500/25 glow"
          >
            Get Started Free →
          </Link>
          <button className="px-8 py-4 rounded-xl glass text-white font-semibold text-lg hover:bg-white/10 transition-all flex items-center gap-2 justify-center">
            <Play className="w-5 h-5" /> Try Demo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-12"
        >
          {[
            { val: '50K+', label: 'Students' },
            { val: '2M+', label: 'Notes Generated' },
            { val: '98%', label: 'Accuracy' },
            { val: '40+', label: 'Languages' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold gradient-text">{stat.val}</div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}