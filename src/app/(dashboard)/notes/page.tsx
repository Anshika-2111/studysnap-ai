'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Search, Download, Copy, Share2, ChevronDown, Star, Clock } from 'lucide-react'
import { toast } from 'sonner'

const notes = [
  {
    id: 1,
    title: 'Photosynthesis - Complete Notes',
    subject: 'Biology',
    date: '2 hours ago',
    color: 'bg-green-400',
    bgColor: 'bg-green-400/10',
    textColor: 'text-green-400',
    content: `• Photosynthesis is the process by which plants convert sunlight into food
- Takes place in chloroplasts containing chlorophyll
- Equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂
- Two stages: Light reactions and Calvin cycle
- Light reactions occur in thylakoid membranes
- Calvin cycle occurs in stroma
- Products: Glucose and Oxygen`,
    tags: ['Biology', '5 Marks', 'Important'],
  },
  {
    id: 2,
    title: "Newton's Laws of Motion",
    subject: 'Physics',
    date: '5 hours ago',
    color: 'bg-blue-400',
    bgColor: 'bg-blue-400/10',
    textColor: 'text-blue-400',
    content: `• First Law: An object remains at rest or in motion unless acted upon by force
- Second Law: F = ma (Force = mass × acceleration)
- Third Law: Every action has an equal and opposite reaction
- Inertia is resistance to change in motion
- Newton's laws form the basis of classical mechanics
- Applications: Rocket propulsion, vehicle braking, sports`,
    tags: ['Physics', '10 Marks', 'Formula'],
  },
  {
    id: 3,
    title: 'Organic Chemistry Reactions',
    subject: 'Chemistry',
    date: 'Yesterday',
    color: 'bg-purple-400',
    bgColor: 'bg-purple-400/10',
    textColor: 'text-purple-400',
    content: `• Addition reactions: Alkenes + H₂ → Alkanes
- Substitution reactions: Replace one atom with another
- Elimination reactions: Remove atoms to form double bond
- Oxidation: Loss of hydrogen or gain of oxygen
- Reduction: Gain of hydrogen or loss of oxygen
- Key reagents: H₂SO₄, NaOH, HCl, KMnO₄`,
    tags: ['Chemistry', 'Detailed', 'Reactions'],
  },
  {
    id: 4,
    title: 'Integration Formulas',
    subject: 'Mathematics',
    date: 'Yesterday',
    color: 'bg-yellow-400',
    bgColor: 'bg-yellow-400/10',
    textColor: 'text-yellow-400',
    content: `• ∫xⁿ dx = xⁿ⁺¹/(n+1) + C
- ∫eˣ dx = eˣ + C
- ∫sin(x) dx = -cos(x) + C
- ∫cos(x) dx = sin(x) + C
- ∫1/x dx = ln|x| + C
- Integration by parts: ∫u dv = uv - ∫v du`,
    tags: ['Maths', '5 Marks', 'Formula'],
  },
]

export default function NotesPage() {
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.subject.toLowerCase().includes(search.toLowerCase())
  )

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content)
    toast.success('Notes copied to clipboard!')
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          My Notes
        </h1>
        <p className="text-gray-400 mt-1">All your AI-generated study notes in one place</p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
        />
      </motion.div>

      {/* Notes Grid */}
      <div className="space-y-4">
        {filtered.map((note, i) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl overflow-hidden"
          >
            {/* Note Header */}
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${note.bgColor} rounded-xl flex items-center justify-center shrink-0`}>
                    <FileText className={`w-6 h-6 ${note.textColor}`} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">{note.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-sm font-medium ${note.textColor}`}>{note.subject}</span>
                      <span className="text-gray-500 text-sm flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {note.date}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      {note.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(note.content)}
                    className="p-2 glass rounded-lg text-gray-400 hover:text-white transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="p-2 glass rounded-lg text-gray-400 hover:text-white transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 glass rounded-lg text-gray-400 hover:text-white transition-colors">
                    <Star className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setExpandedId(expandedId === note.id ? null : note.id)}
                    className="p-2 glass rounded-lg text-gray-400 hover:text-white transition-colors"
                  >
                    <motion.div animate={{ rotate: expandedId === note.id ? 180 : 0 }}>
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>
                </div>
              </div>
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
              {expandedId === note.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-6 pb-6 border-t border-white/10 pt-4">
                    <div className="bg-white/5 rounded-xl p-5">
                      {note.content.split('\n').map((line, i) => (
                        <p key={i} className="text-gray-300 text-sm py-1 leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button className="flex items-center gap-2 gradient-bg text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-all">
                        <Download className="w-4 h-4" /> Download PDF
                      </button>
                      <button className="flex items-center gap-2 glass text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-all">
                        <Share2 className="w-4 h-4" /> Share
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  )
}