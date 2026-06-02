'use client'
import { motion } from 'framer-motion'
import { FileText, Brain, Flame, Star, Upload, Clock } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const weeklyData = [
  { day: 'Mon', notes: 2, quizzes: 1 },
  { day: 'Tue', notes: 5, quizzes: 3 },
  { day: 'Wed', notes: 3, quizzes: 2 },
  { day: 'Thu', notes: 7, quizzes: 5 },
  { day: 'Fri', notes: 4, quizzes: 3 },
  { day: 'Sat', notes: 8, quizzes: 6 },
  { day: 'Sun', notes: 6, quizzes: 4 },
]

const recentNotes = [
  { title: 'Photosynthesis - Chapter 6', subject: 'Biology', time: '2 hours ago', color: 'bg-green-400/10 text-green-400' },
  { title: "Newton's Laws of Motion", subject: 'Physics', time: '5 hours ago', color: 'bg-blue-400/10 text-blue-400' },
  { title: 'Organic Chemistry Reactions', subject: 'Chemistry', time: 'Yesterday', color: 'bg-purple-400/10 text-purple-400' },
  { title: 'Integration Formulas', subject: 'Maths', time: 'Yesterday', color: 'bg-yellow-400/10 text-yellow-400' },
]

const stats = [
  { label: 'Notes Generated', value: '24', icon: FileText, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { label: 'Quizzes Taken', value: '12', icon: Brain, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { label: 'Study Streak', value: '7 days', icon: Flame, color: 'text-orange-400', bg: 'bg-orange-400/10' },
  { label: 'Avg Quiz Score', value: '85%', icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Good morning, Student! 👋
        </h1>
        <p className="text-gray-400 mt-1">Ready to ace your exams today?</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-5"
          >
            <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass rounded-2xl p-6"
        >
          <h2 className="text-white font-semibold text-lg mb-6">Weekly Activity</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="colorNotes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorQuizzes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#6b7280" tick={{ fontSize: 12 }} />
              <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: '#1f2937',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  color: '#fff'
                }}
              />
              <Area type="monotone" dataKey="notes" stroke="#8b5cf6" fill="url(#colorNotes)" strokeWidth={2} />
              <Area type="monotone" dataKey="quizzes" stroke="#06b6d4" fill="url(#colorQuizzes)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-400" />
              <span className="text-gray-400 text-sm">Notes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-400" />
              <span className="text-gray-400 text-sm">Quizzes</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <h2 className="text-white font-semibold text-lg mb-6">Study Streak 🔥</h2>
          <div className="text-6xl font-bold gradient-text text-center my-6">7</div>
          <p className="text-gray-400 text-center text-sm mb-6">days in a row!</p>
          <div className="grid grid-cols-7 gap-1">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div key={i} className="text-center">
                <div className={`w-full aspect-square rounded-lg mb-1 ${i < 7 ? 'gradient-bg' : 'bg-white/5'}`} />
                <span className="text-gray-500 text-xs">{day}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white font-semibold text-lg">Recent Notes</h2>
          <a href="/notes" className="text-purple-400 text-sm hover:text-purple-300">View all →</a>
        </div>
        <div className="space-y-3">
          {recentNotes.map((note, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${note.color} flex items-center justify-center`}>
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">{note.title}</div>
                  <div className="text-gray-500 text-xs">{note.subject}</div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-gray-500 text-xs">
                <Clock className="w-3 h-3" />
                {note.time}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <a href="/upload" className="glass rounded-2xl p-6 flex items-center gap-4 hover:bg-white/5 transition-all cursor-pointer group">
          <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <Upload className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-white font-semibold">Upload New Content</div>
            <div className="text-gray-400 text-sm">PDF or YouTube link</div>
          </div>
        </a>
        <a href="/quiz" className="glass rounded-2xl p-6 flex items-center gap-4 hover:bg-white/5 transition-all cursor-pointer group">
          <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <Brain className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <div className="text-white font-semibold">Take a Quiz</div>
            <div className="text-gray-400 text-sm">Test your knowledge</div>
          </div>
        </a>
      </motion.div>
    </div>
  )
}