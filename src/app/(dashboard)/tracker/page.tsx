'use client'
import { motion } from 'framer-motion'
import { BarChart2, Brain, Clock, Target, TrendingUp, AlertCircle } from 'lucide-react'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

const subjectData = [
  { subject: 'Physics', score: 75 },
  { subject: 'Chemistry', score: 60 },
  { subject: 'Biology', score: 90 },
  { subject: 'Maths', score: 55 },
  { subject: 'English', score: 85 },
]

const radarData = [
  { subject: 'Physics', A: 75 },
  { subject: 'Chemistry', A: 60 },
  { subject: 'Biology', A: 90 },
  { subject: 'Maths', A: 55 },
  { subject: 'English', A: 85 },
]

const weeklyHours = [
  { day: 'Mon', hours: 2 },
  { day: 'Tue', hours: 3.5 },
  { day: 'Wed', hours: 1.5 },
  { day: 'Thu', hours: 4 },
  { day: 'Fri', hours: 2.5 },
  { day: 'Sat', hours: 5 },
  { day: 'Sun', hours: 3 },
]

const stats = [
  { label: 'Topics Completed', value: '24', icon: Target, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { label: 'Quiz Accuracy', value: '85%', icon: Brain, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { label: 'Study Hours', value: '21.5h', icon: Clock, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
  { label: 'Weekly Growth', value: '+12%', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-400/10' },
]

export default function TrackerPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Revision Tracker
        </h1>
        <p className="text-gray-400 mt-1">Monitor your study progress and identify weak areas</p>
      </motion.div>

      {/* Stats */}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Study Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6"
        >
          <h2 className="text-white font-semibold text-lg mb-6">Weekly Study Hours</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyHours}>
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
              <Bar dataKey="hours" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Subject Performance Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <h2 className="text-white font-semibold text-lg mb-6">Subject Performance</h2>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <Radar dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Subject Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-6"
      >
        <h2 className="text-white font-semibold text-lg mb-6">Subject-wise Progress</h2>
        <div className="space-y-4">
          {subjectData.map((item, i) => (
            <div key={i}>
              <div className="flex justify-between mb-2">
                <span className="text-white text-sm font-medium">{item.subject}</span>
                <span className="text-gray-400 text-sm">{item.score}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.score}%` }}
                  transition={{ delay: i * 0.1 + 0.5, duration: 0.8 }}
                  className={`h-2 rounded-full ${
                    item.score >= 80 ? 'bg-green-400' :
                    item.score >= 60 ? 'bg-yellow-400' : 'bg-red-400'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Weak Topics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-2xl p-6"
      >
        <h2 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-yellow-400" />
          Weak Areas — Need Revision
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { topic: 'Integration', subject: 'Maths', score: 55 },
            { topic: 'Thermodynamics', subject: 'Chemistry', score: 60 },
            { topic: 'Optics', subject: 'Physics', score: 65 },
          ].map((item, i) => (
            <div key={i} className="bg-yellow-400/10 border border-yellow-400/20 rounded-xl p-4">
              <div className="text-white font-medium">{item.topic}</div>
              <div className="text-yellow-400 text-sm">{item.subject}</div>
              <div className="text-gray-400 text-sm mt-1">Score: {item.score}%</div>
              <button className="mt-3 w-full gradient-bg text-white text-xs py-2 rounded-lg hover:opacity-90 transition-all">
                Revise Now →
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}