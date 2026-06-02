'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Is StudySnap AI completely free to use?',
    a: 'Yes! Our free plan gives you 5 PDF uploads and 5 YouTube summaries per month with basic notes generation. No credit card required.',
  },
  {
    q: 'Which exams is StudySnap AI best suited for?',
    a: 'StudySnap AI works great for JEE, NEET, UPSC, GATE, board exams, university exams, and any competitive exam that requires notes and revision.',
  },
  {
    q: 'How accurate are the AI-generated notes?',
    a: 'Our AI achieves 98% accuracy in summarizing and generating notes. It preserves all key concepts, formulas, and important points from your source material.',
  },
  {
    q: 'Can I upload any type of PDF?',
    a: 'Yes! You can upload textbooks, handwritten notes (scanned), lecture slides, previous year papers, and any study material in PDF format.',
  },
  {
    q: 'Does it work with regional language YouTube videos?',
    a: 'Yes! We support 40+ languages including Hindi, Tamil, Telugu, Bengali, Marathi and more. Perfect for regional coaching channel content.',
  },
  {
    q: 'How does the handwritten notes export work?',
    a: 'Our AI converts your generated notes into a realistic handwritten style PDF using beautiful fonts and notebook-style formatting.',
  },
  {
    q: 'Is my data safe and private?',
    a: 'Absolutely. All your uploads and notes are private to your account. We use Supabase with Row Level Security ensuring only you can access your data.',
  },
  {
    q: 'Can I use it on my mobile phone?',
    a: 'Yes! StudySnap AI is fully responsive and works perfectly on mobile, tablet, and desktop browsers.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 bg-gray-950 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Frequently Asked
            <span className="gradient-text"> Questions</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know about StudySnap AI.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-white font-medium pr-4">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-purple-400" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/10 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}