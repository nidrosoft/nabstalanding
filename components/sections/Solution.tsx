'use client'

import { motion } from 'framer-motion'
import { Location, Flash, ShieldTick, TickCircle } from 'iconsax-react'

const valueProps = [
  {
    icon: Location,
    title: 'Hyperlocal',
    description: 'Find items in your neighborhood. Filter by distance. Pick up today.',
    features: ['GPS-powered search', 'Walking distance filter', 'Same-day pickup'],
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Flash,
    title: 'Lightning Fast',
    description: 'List in seconds. Snap a photo, set a price, go live instantly.',
    features: ['AI-powered listings', '30-second posting', 'Smart pricing'],
    gradient: 'from-amber-500 to-orange-400',
  },
  {
    icon: ShieldTick,
    title: 'Safe & Trusted',
    description: 'Verified profiles, secure messaging, and a community that cares.',
    features: ['ID verification', 'Secure payments', '24/7 support'],
    gradient: 'from-emerald-500 to-green-400',
  },
]

export default function Solution() {
  return (
    <section className="relative py-24 md:py-40 overflow-hidden">
      {/* Premium Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-start via-primary-end to-pink-600">
        {/* Animated Gradient Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 left-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-black/10 rounded-full blur-3xl"
        />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            THE SOLUTION
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-[1.1]">
            Meet{' '}
            <span className="relative">
              nabsta
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-white/50 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
            The marketplace that just works. Built for your community, 
            designed for the modern age.
          </p>
        </motion.div>

        {/* Value Props Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {valueProps.map((prop, i) => {
            const Icon = prop.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                {/* Card Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${prop.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                
                {/* Card */}
                <div className="relative h-full bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${prop.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon size={32} className="text-white" variant="Bold" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-3">{prop.title}</h3>
                  <p className="text-white/70 leading-relaxed mb-6">{prop.description}</p>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    {prop.features.map((feature, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + j * 0.1 }}
                        className="flex items-center gap-2 text-sm text-white/80"
                      >
                        <TickCircle size={16} className="text-green-400" variant="Bold" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-white text-gray-900 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Start Exploring →
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

