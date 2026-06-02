'use client'
import { motion } from 'framer-motion'
import { Check, Zap } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    desc: 'Perfect for getting started',
    color: 'border-white/10',
    btnClass: 'glass text-white hover:bg-white/10',
    features: [
      '5 PDF uploads per month',
      '5 YouTube summaries per month',
      'Basic notes generation',
      '2 & 5 mark answers',
      '3 AI quizzes per month',
      'Basic revision tracker',
    ],
  },
  {
    name: 'Pro',
    price: '₹199',
    period: 'per month',
    desc: 'Best for serious exam prep',
    color: 'border-purple-500',
    btnClass: 'gradient-bg text-white hover:opacity-90',
    popular: true,
    features: [
      'Unlimited PDF uploads',
      'Unlimited YouTube summaries',
      'Advanced notes generation',
      'All mark types including detailed',
      'Unlimited AI quizzes',
      'Handwritten notes export',
      'Smart revision tracker',
      'AI Doubt Solver',
      'Multi-language support',
    ],
  },
  {
    name: 'Team',
    price: '₹499',
    period: 'per month',
    desc: 'For study groups & coaching',
    color: 'border-white/10',
    btnClass: 'glass text-white hover:bg-white/10',
    features: [
      'Everything in Pro',
      'Up to 10 members',
      'Shared notes library',
      'Group quiz competitions',
      'Analytics dashboard',
      'Priority support',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-950 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">Pricing</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Simple &amp;
            <span className="gradient-text"> Transparent Pricing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Start for free. Upgrade when you need more power.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`relative glass rounded-2xl p-8 border-2 ${plan.color}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="gradient-bg text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                    <Zap className="w-3 h-3" /> MOST POPULAR
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.desc}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 text-sm mb-1">/{plan.period}</span>
                </div>
              </div>
              <button className={`w-full py-3 rounded-xl font-semibold transition-all mb-8 ${plan.btnClass}`}>
                Get Started
              </button>
              <ul className="space-y-3">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-gray-300 text-sm">
                    <Check className="w-4 h-4 text-purple-400 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}