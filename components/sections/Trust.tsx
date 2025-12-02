'use client'

import { motion } from 'framer-motion'
import { TickCircle, Lock, Location, Warning2, ShieldTick, MessageQuestion } from 'iconsax-react'

const trustFeatures = [
  {
    icon: TickCircle,
    title: 'Verified Profiles',
    description: 'Every user goes through ID verification. Real people, real reviews, real trust.',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Lock,
    title: 'Secure Messaging',
    description: 'End-to-end encrypted conversations. Your privacy is non-negotiable.',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Location,
    title: 'Safe Meetup Spots',
    description: 'AI-suggested public locations with high foot traffic for safe exchanges.',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    icon: Warning2,
    title: 'Report & Block',
    description: 'One-tap reporting system. Bad actors are removed within 24 hours.',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: ShieldTick,
    title: 'Fraud Protection',
    description: 'Advanced AI detects scams before they happen. We\'ve got your back.',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: MessageQuestion,
    title: '24/7 Support',
    description: 'Real humans ready to help, any time of day or night. Always here for you.',
    gradient: 'from-cyan-500 to-blue-500',
  },
]

export default function Trust() {
  return (
    <section id="trust" className="relative py-24 md:py-32 bg-gray-950 text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-gray-950" />
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary-start/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]"
        />
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white text-sm font-semibold mb-8"
          >
            <ShieldTick size={16} variant="Bold" className="text-green-400" />
            TRUST & SAFETY
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.1]">
            Your safety is{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
              non-negotiable
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We've built multiple layers of protection so you can buy and sell with complete peace of mind.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustFeatures.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative"
              >
                {/* Card Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Card */}
                <div className="relative h-full bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={28} className="text-white" variant="Bold" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '99.9%', label: 'Uptime' },
            { value: '<2hrs', label: 'Avg Response' },
            { value: '0', label: 'Data Breaches' },
            { value: '100%', label: 'Encrypted' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

