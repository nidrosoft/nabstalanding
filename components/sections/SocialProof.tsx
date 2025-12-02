'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

const logos = [
  { name: 'TechCrunch', logo: 'TC' },
  { name: 'Forbes', logo: 'Forbes' },
  { name: 'Product Hunt', logo: 'PH' },
  { name: 'The Verge', logo: 'Verge' },
  { name: 'Wired', logo: 'WIRED' },
  { name: 'Fast Company', logo: 'FC' },
]

const stats = [
  { value: 10000, suffix: '+', label: 'Active Users', description: 'Growing daily' },
  { value: 4.9, suffix: '', label: 'App Rating', description: 'On App Store' },
  { value: 50000, suffix: '+', label: 'Items Sold', description: 'And counting' },
  { value: 50, suffix: '+', label: 'Cities', description: 'Nationwide' },
]

function AnimatedCounter({ value, suffix = '', decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })

  useEffect(() => {
    if (inView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [inView, value, decimals])

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : count.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function SocialProof() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured In - Logo Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-8">
            Featured in
          </p>
          
          <div className="relative">
            {/* Gradient Masks */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
            
            {/* Marquee */}
            <div className="overflow-hidden">
              <motion.div
                className="flex items-center gap-16"
                animate={{ x: [0, -1000] }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration: 30,
                    ease: 'linear',
                  },
                }}
              >
                {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 text-2xl md:text-3xl font-bold text-gray-300 hover:text-gray-400 transition-colors cursor-default select-none"
                  >
                    {logo.logo}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative group"
            >
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-primary-start/20 hover:shadow-lg hover:shadow-primary-start/5 transition-all duration-300">
                {/* Decorative gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-start/5 to-primary-end/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative">
                  <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2">
                    <AnimatedCounter 
                      value={stat.value} 
                      suffix={stat.suffix}
                      decimals={stat.value < 10 ? 1 : 0}
                    />
                  </div>
                  <div className="text-base font-semibold text-gray-700 mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-gray-500">
                    {stat.description}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-12"
        >
          {[
            { icon: '🏆', text: 'Product Hunt #1' },
            { icon: '⭐', text: 'Best App 2024' },
            { icon: '🔒', text: 'Bank-Level Security' },
            { icon: '💚', text: 'Carbon Neutral' },
          ].map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 text-white text-sm font-medium"
            >
              <span>{badge.icon}</span>
              <span>{badge.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

