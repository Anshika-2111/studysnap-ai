'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Zap, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-lg">StudySnap AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-gray-400 hover:text-white transition-colors text-sm">Features</Link>
          <Link href="#pricing" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</Link>
          <Link href="#faq" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="text-gray-400 hover:text-white transition-colors text-sm px-4 py-2">
            Login
          </Link>
          <Link href="/signup" className="gradient-bg text-white text-sm px-5 py-2 rounded-lg hover:opacity-90 transition-all">
            Get Started
          </Link>
        </div>

        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass border-t border-white/10 px-6 py-4 flex flex-col gap-4"
        >
          <Link href="#features" className="text-gray-400 hover:text-white text-sm">Features</Link>
          <Link href="#pricing" className="text-gray-400 hover:text-white text-sm">Pricing</Link>
          <Link href="#faq" className="text-gray-400 hover:text-white text-sm">FAQ</Link>
          <Link href="/login" className="text-gray-400 hover:text-white text-sm">Login</Link>
          <Link href="/signup" className="gradient-bg text-white text-sm px-5 py-2 rounded-lg text-center">Get Started</Link>
        </motion.div>
      )}
    </motion.nav>
  )
}