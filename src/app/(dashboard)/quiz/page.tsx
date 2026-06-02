'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Clock, CheckCircle, XCircle, Trophy } from 'lucide-react'

const questions = [
  {
    question: 'What is the powerhouse of the cell?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Body'],
    correct: 1,
  },
  {
    question: 'What is Newton\'s Second Law of Motion?',
    options: ['F = ma', 'E = mc²', 'V = IR', 'P = mv'],
    correct: 0,
  },
  {
    question: 'What is the chemical formula of water?',
    options: ['CO2', 'H2O', 'NaCl', 'O2'],
    correct: 1,
  },
  {
    question: 'Who developed the theory of relativity?',
    options: ['Newton', 'Bohr', 'Einstein', 'Faraday'],
    correct: 2,
  },
  {
    question: 'What is the speed of light?',
    options: ['3×10⁸ m/s', '3×10⁶ m/s', '3×10¹⁰ m/s', '3×10⁴ m/s'],
    correct: 0,
  },
]

export default function QuizPage() {
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [answers, setAnswers] = useState<boolean[]>([])

  const handleAnswer = (index: number) => {
    if (selected !== null) return
    setSelected(index)
    const correct = index === questions[current].correct
    if (correct) setScore(score + 1)
    setAnswers([...answers, correct])
  }

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true)
    } else {
      setCurrent(current + 1)
      setSelected(null)
    }
  }

  const handleRestart = () => {
    setStarted(false)
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
    setAnswers([])
  }

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            AI Quiz Generator
          </h1>
          <p className="text-gray-400 mt-1">Test your knowledge with AI-generated questions</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-8 text-center"
        >
          <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Ready to test yourself?</h2>
          <p className="text-gray-400 mb-8">5 questions • Mixed subjects • Instant feedback</p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Questions', value: '5' },
              { label: 'Time Limit', value: '10 min' },
              { label: 'Difficulty', value: 'Medium' },
            ].map((item) => (
              <div key={item.label} className="bg-white/5 rounded-xl p-4">
                <div className="text-2xl font-bold gradient-text">{item.value}</div>
                <div className="text-gray-400 text-sm">{item.label}</div>
              </div>
            ))}
          </div>

          <motion.button
            onClick={() => setStarted(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="gradient-bg text-white px-10 py-4 rounded-xl font-semibold text-lg glow"
          >
            Start Quiz 🚀
          </motion.button>
        </motion.div>
      </div>
    )
  }

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-2xl p-8 text-center"
        >
          <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h2>
          <p className="text-gray-400 mb-8">Here are your results</p>

          <div className="text-7xl font-bold gradient-text mb-2">{percentage}%</div>
          <p className="text-gray-400 mb-8">{score} out of {questions.length} correct</p>

          <div className="grid grid-cols-5 gap-2 mb-8">
            {answers.map((correct, i) => (
              <div key={i} className={`p-3 rounded-xl flex items-center justify-center ${correct ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                {correct
                  ? <CheckCircle className="w-5 h-5 text-green-400" />
                  : <XCircle className="w-5 h-5 text-red-400" />
                }
              </div>
            ))}
          </div>

          <div className="flex gap-4 justify-center">
            <motion.button
              onClick={handleRestart}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="gradient-bg text-white px-8 py-3 rounded-xl font-semibold"
            >
              Try Again
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass text-white px-8 py-3 rounded-xl font-semibold"
            >
              New Quiz
            </motion.button>
          </div>
        </motion.div>
      </div>
    )
  }

  const question = questions[current]

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Question {current + 1}/{questions.length}
        </h1>
        <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl">
          <Clock className="w-4 h-4 text-purple-400" />
          <span className="text-white text-sm font-medium">10:00</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-white/10 rounded-full h-2">
        <motion.div
          className="gradient-bg h-2 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${((current) / questions.length) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="glass rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold text-white mb-8">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((option, i) => {
              let style = 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
              if (selected !== null) {
                if (i === question.correct) style = 'bg-green-500/20 border border-green-500 text-green-400'
                else if (i === selected && selected !== question.correct) style = 'bg-red-500/20 border border-red-500 text-red-400'
                else style = 'bg-white/5 border border-white/10 text-gray-500'
              }

              return (
                <motion.button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  whileHover={selected === null ? { scale: 1.01 } : {}}
                  whileTap={selected === null ? { scale: 0.99 } : {}}
                  className={`w-full text-left px-5 py-4 rounded-xl transition-all ${style}`}
                >
                  <span className="font-medium mr-3">{String.fromCharCode(65 + i)}.</span>
                  {option}
                </motion.button>
              )
            })}
          </div>

          {selected !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex justify-end"
            >
              <button
                onClick={handleNext}
                className="gradient-bg text-white px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-all"
              >
                {current + 1 >= questions.length ? 'See Results →' : 'Next Question →'}
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}