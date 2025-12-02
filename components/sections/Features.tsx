'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Camera, Money, MagicStar, Location, Tag, Diamonds, MessageText, MoneyRecive, Edit2, Tag2, Chart } from 'iconsax-react'

const features = [
  {
    title: 'Snap, List, Sell',
    subtitle: 'Selling made ridiculously simple',
    description: 'No complicated forms. No hidden fees. Just quick, easy listings that get seen by thousands.',
    points: [
      { icon: Camera, text: 'AI-powered photo enhancement' },
      { icon: Money, text: 'Smart price suggestions' },
      { icon: MagicStar, text: 'Go live in 30 seconds' },
    ],
    gradient: 'from-violet-500 to-purple-600',
    screen: {
      header: 'Create Listing',
      content: 'camera',
    },
  },
  {
    title: 'Shop Your Area',
    subtitle: 'Discover treasures nearby',
    description: 'From vintage furniture to the latest electronics - it\'s all in your backyard, waiting to be found.',
    points: [
      { icon: Location, text: 'GPS-powered local search' },
      { icon: Tag, text: 'Smart category filters' },
      { icon: Diamonds, text: 'Personalized recommendations' },
    ],
    gradient: 'from-blue-500 to-cyan-500',
    screen: {
      header: 'Explore',
      content: 'browse',
    },
  },
  {
    title: 'Chat & Connect',
    subtitle: 'Message sellers instantly',
    description: 'Negotiate, ask questions, and arrange pickups - all in real-time without leaving the app.',
    points: [
      { icon: MessageText, text: 'Real-time messaging' },
      { icon: MoneyRecive, text: 'In-app offer system' },
      { icon: Location, text: 'Safe meetup suggestions' },
    ],
    gradient: 'from-emerald-500 to-teal-500',
    screen: {
      header: 'Messages',
      content: 'chat',
    },
  },
  {
    title: 'Track & Optimize',
    subtitle: 'Your selling dashboard',
    description: 'See what\'s working with detailed analytics and optimize your listings for faster sales.',
    points: [
      { icon: Chart, text: 'Real-time analytics' },
      { icon: Edit2, text: 'Quick edit tools' },
      { icon: Tag2, text: 'One-tap sold marking' },
    ],
    gradient: 'from-amber-500 to-orange-500',
    screen: {
      header: 'Dashboard',
      content: 'stats',
    },
  },
]

function FeaturePhone({ feature, index }: { feature: typeof features[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Glow Effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-[3rem] blur-3xl opacity-30 scale-90`} />
      
      {/* Phone Frame */}
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-[280px] md:w-[300px] mx-auto"
      >
        <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl shadow-black/30">
          <div className="relative bg-white rounded-[2.5rem] overflow-hidden">
            {/* Dynamic Island */}
            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-full z-20" />
            
            {/* Screen Content */}
            <div className={`aspect-[9/19.5] bg-gradient-to-br ${feature.gradient}`}>
              {/* Status Bar */}
              <div className="flex justify-between items-center px-8 pt-14 pb-2">
                <span className="text-xs font-semibold text-white/90">9:41</span>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-2 bg-white/90 rounded-sm" />
                </div>
              </div>
              
              {/* Header */}
              <div className="px-5 py-3">
                <h4 className="text-lg font-bold text-white">{feature.screen.header}</h4>
              </div>
              
              {/* Dynamic Content Based on Screen Type */}
              <div className="px-5 space-y-3">
                {feature.screen.content === 'camera' && (
                  <>
                    <div className="aspect-square bg-white/20 rounded-2xl flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border-4 border-white/50 flex items-center justify-center">
                        <Camera size={32} className="text-white" variant="Bold" />
                      </div>
                    </div>
                    <div className="bg-white/20 rounded-xl p-3">
                      <div className="h-3 w-3/4 bg-white/40 rounded mb-2" />
                      <div className="h-3 w-1/2 bg-white/30 rounded" />
                    </div>
                  </>
                )}
                
                {feature.screen.content === 'browse' && (
                  <div className="grid grid-cols-2 gap-2">
                    {[1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="bg-white/20 rounded-xl p-2"
                      >
                        <div className="aspect-square bg-white/20 rounded-lg mb-2" />
                        <div className="h-2 w-3/4 bg-white/40 rounded mb-1" />
                        <div className="h-2 w-1/2 bg-white/30 rounded" />
                      </motion.div>
                    ))}
                  </div>
                )}
                
                {feature.screen.content === 'chat' && (
                  <div className="space-y-3">
                    {[
                      { align: 'left', text: 'Is this still available?' },
                      { align: 'right', text: 'Yes! When can you pick up?' },
                      { align: 'left', text: 'Today at 5pm works!' },
                    ].map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: msg.align === 'left' ? -20 : 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.15 }}
                        className={`flex ${msg.align === 'right' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-xs ${
                          msg.align === 'right' 
                            ? 'bg-white text-gray-900' 
                            : 'bg-white/20 text-white'
                        }`}>
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
                
                {feature.screen.content === 'stats' && (
                  <div className="space-y-3">
                    <div className="bg-white/20 rounded-xl p-4">
                      <div className="text-2xl font-bold text-white mb-1">$2,450</div>
                      <div className="text-xs text-white/70">Total Earnings</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white/20 rounded-xl p-3 text-center">
                        <div className="text-lg font-bold text-white">24</div>
                        <div className="text-xs text-white/70">Items Sold</div>
                      </div>
                      <div className="bg-white/20 rounded-xl p-3 text-center">
                        <div className="text-lg font-bold text-white">4.9</div>
                        <div className="text-xs text-white/70">Rating</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Bottom Nav */}
              <div className="absolute bottom-0 inset-x-0 bg-black/20 backdrop-blur-sm px-6 py-3">
                <div className="w-32 h-1 bg-white/50 rounded-full mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Features() {
  const containerRef = useRef<HTMLElement>(null)

  return (
    <section ref={containerRef} id="features" className="relative py-24 md:py-32 bg-[#FAFBFC] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-start/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-start/10 text-primary-start text-sm font-semibold mb-6"
          >
            <MagicStar size={16} variant="Bold" />
            POWERFUL FEATURES
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
            Everything you need,{' '}
            <span className="text-gradient">nothing you don't</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We've reimagined every aspect of buying and selling locally. 
            Here's what makes nabsta different.
          </p>
        </motion.div>

        {/* Features List */}
        <div className="space-y-32">
          {features.map((feature, index) => {
            const isEven = index % 2 === 0

            return (
              <div key={index} className="relative">
                <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isEven ? 'lg:grid-flow-dense' : ''}`}>
                  {/* Phone - Left for even, Right for odd */}
                  <div className={!isEven ? 'lg:col-start-2' : ''}>
                    <FeaturePhone feature={feature} index={index} />
                  </div>

                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}
                  >
                    {/* Feature Number */}
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} text-white font-bold text-lg mb-6`}>
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                      {feature.title}
                    </h3>
                    
                    <p className="text-xl text-gray-500 mb-6">{feature.subtitle}</p>

                    {/* Feature Points */}
                    <div className="space-y-4 mb-8">
                      {feature.points.map((point, i) => {
                        const Icon = point.icon
                        return (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                            className="flex items-center gap-4 group p-3 rounded-xl hover:bg-gray-100 transition-colors cursor-default"
                          >
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}>
                              <Icon size={22} className="text-white" variant="Bold" />
                            </div>
                            <span className="text-lg text-gray-700 font-medium group-hover:text-gray-900 transition-colors">{point.text}</span>
                          </motion.div>
                        )
                      })}
                    </div>

                    <p className="text-gray-600 leading-relaxed text-lg">{feature.description}</p>
                  </motion.div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

