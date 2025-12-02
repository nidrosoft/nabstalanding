'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CloseCircle } from 'iconsax-react'

const painPoints = [
  { 
    title: 'Endless Scrolling',
    text: 'Hours wasted on irrelevant listings that don\'t match what you need',
  },
  { 
    title: 'Hidden Fees',
    text: 'Surprise charges eating into your hard-earned profits',
  },
  { 
    title: 'Safety Concerns',
    text: 'Sketchy meetups with unverified strangers',
  },
  { 
    title: 'Outdated Experience',
    text: 'Clunky interfaces that feel stuck in 2010',
  },
  { 
    title: 'Not Actually Local',
    text: 'Items are miles away, defeating the whole purpose',
  },
]

export default function Problem() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-gray-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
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
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative"
          >
            {/* Frustrated User Illustration */}
            <div className="relative">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-3xl blur-2xl" />
              
              {/* Main Card */}
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700/50">
                {/* Fake App Screenshots - Chaos */}
                <div className="space-y-4">
                  {/* Cluttered Interface Mock */}
                  <div className="bg-gray-700/50 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-gray-600" />
                      <div className="flex-1">
                        <div className="h-3 w-24 bg-gray-600 rounded" />
                        <div className="h-2 w-16 bg-gray-600/50 rounded mt-1" />
                      </div>
                      <div className="text-red-400 text-xs font-bold">$$$</div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="aspect-square bg-gray-600/50 rounded-lg" />
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-gray-500">47 miles away</span>
                      <span className="text-xs text-red-400">+ $15 fee</span>
                    </div>
                  </div>

                  {/* Error Messages */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    className="bg-red-500/20 border border-red-500/30 rounded-xl p-3 flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-red-500/30 flex items-center justify-center">
                      <span className="text-red-400">⚠️</span>
                    </div>
                    <div>
                      <p className="text-sm text-red-400 font-medium">Seller not responding</p>
                      <p className="text-xs text-gray-500">Last seen 3 weeks ago</p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.7 }}
                    className="bg-orange-500/20 border border-orange-500/30 rounded-xl p-3 flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-orange-500/30 flex items-center justify-center">
                      <span className="text-orange-400">📍</span>
                    </div>
                    <div>
                      <p className="text-sm text-orange-400 font-medium">Meetup cancelled</p>
                      <p className="text-xs text-gray-500">Buyer didn't show up</p>
                    </div>
                  </motion.div>
                </div>

                {/* Frustrated Emoji */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.9, type: 'spring', stiffness: 200 }}
                  className="absolute -top-6 -right-6 w-16 h-16 bg-gray-800 rounded-2xl border border-gray-700 flex items-center justify-center text-3xl shadow-xl"
                >
                  😤
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                THE PROBLEM
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.1]"
            >
              Local marketplaces are{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
                broken
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-400 mb-10"
            >
              Buying and selling in your community shouldn't feel like a chore. 
              Yet here we are.
            </motion.p>

            <div className="space-y-4">
              {painPoints.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="group flex items-start gap-4 p-4 rounded-xl bg-gray-800/50 border border-gray-700/50 hover:border-red-500/30 hover:bg-gray-800 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                    <CloseCircle size={20} className="text-red-400" variant="Bold" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{point.title}</h4>
                    <p className="text-gray-400 text-sm">{point.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

