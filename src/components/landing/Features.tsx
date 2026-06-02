'use client'
import { motion } from 'framer-motion'
import {
  Play, FileText, Star, NotepadText,
  Brain, PenLine, BarChart2, Layers,
  MessageCircle, Globe
} from 'lucide-react'

const features = [
  { icon: Play, title: 'YouTube Lecture Summarizer', desc: 'Paste any YouTube link and get smart summarized notes instantly.', color: 'text-red-400', bg: 'bg-red-400/10' },
  { icon: FileText, title: 'PDF Smart Notes Generator', desc: 'Upload PDFs and convert them into clean, exam-ready notes.', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { icon: Star, title: 'Marks-wise Answer Generator', desc: 'Get 2, 5, or 10 mark answers tailored for your exam pattern.', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  { icon: NotepadText, title: 'Sticky Notes Revision System', desc: 'Beautiful sticky notes for quick last-minute revision.', color: 'text-pink-400', bg: 'bg-pink-400/10' },
  { icon: Brain, title: 'AI Quiz Generator', desc: 'Auto-generate MCQ quizzes from your notes to test yourself.', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { icon: PenLine, title: 'Handwritten Notes Export', desc: 'Export your notes in a realistic handwritten style PDF.', color: 'text-green-400', bg: 'bg-green-400/10' },
  { icon: BarChart2, title: 'Smart Revision Tracker', desc: 'Track your study progress and get revision reminders.', color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
  { icon: Layers, title: 'Flashcards & Recall Practice', desc: 'Create flashcards for spaced repetition and better recall.', color: 'text-orange-400', bg: 'bg-orange-400/10' },
  { icon: MessageCircle, title: 'AI Doubt Solver', desc: 'Ask any doubt and get instant AI-powered explanations.', color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
  { icon: Globe, title: 'Multi-language Support', desc: 'Generate notes in 40+ languages for regional exam prep.', color: 'text-teal-400', bg: 'bg-teal-400/10' },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gray-950 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">Features</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Everything You Need to
            <span className="gradient-text"> Ace Your Exams</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Powerful AI tools designed specifically for students preparing for competitive exams.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass rounded-2xl p-6 cursor-pointer group"
            >
              <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}