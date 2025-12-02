'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Apple, GooglePlay, Star1, ArrowDown } from 'iconsax-react'
import { useIsMobile } from '@/hooks/useIsMobile'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const isMobile = useIsMobile()
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Disable parallax on mobile for better performance
  const y = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, isMobile ? 1 : 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, isMobile ? 1 : 0.95])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Premium Background */}
      <div className="absolute inset-0 bg-[#FAFBFC]">
        {/* Animated Gradient Mesh - Hidden on mobile for performance */}
        <div className="absolute inset-0 overflow-hidden hidden md:block">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-conic from-primary-start/20 via-transparent to-primary-end/20 blur-3xl"
          />
        </div>
        
        {/* Gradient Orbs - Static on mobile, animated on desktop */}
        <div
          className="absolute top-0 right-0 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-gradient-to-br from-primary-start/25 to-primary-end/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-gradient-to-tr from-blue-500/15 to-purple-500/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"
        />
        {/* Third orb - hidden on mobile */}
        <div
          className="hidden md:block absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-gradient-to-br from-amber-500/10 to-rose-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
        />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        
        {/* Floating 3D Elements - Hidden on mobile for performance */}
        <div className="hidden md:block">
          <motion.div
            animate={{ y: [-20, 20, -20], rotate: [0, 10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-[10%] w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-start to-primary-end opacity-20 shadow-xl"
            style={{ transform: 'perspective(1000px) rotateX(20deg) rotateY(-20deg)' }}
          />
          <motion.div
            animate={{ y: [20, -20, 20], rotate: [0, -15, 0], scale: [1, 0.9, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/3 right-[15%] w-28 h-28 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 opacity-15 shadow-xl"
          />
          <motion.div
            animate={{ y: [-15, 25, -15], rotate: [0, 20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-1/3 left-[20%] w-16 h-16 rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 opacity-20 shadow-xl"
          />
          <motion.div
            animate={{ y: [10, -30, 10], rotate: [0, -10, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-1/4 right-[25%] w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 opacity-15 shadow-xl"
          />
        </div>
      </div>

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-lg shadow-black/5 border border-gray-100 mb-8"
            >
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-lg"
              >
                ✨
              </motion.span>
              <span className="text-sm font-semibold text-gray-700">
                Now Available on iOS & Android
              </span>
              <span className="flex items-center gap-1 text-sm font-bold text-primary-start">
                <Star1 size={14} variant="Bold" className="text-amber-400" />
                4.9
              </span>
            </motion.div>

            {/* Headline */}
            <div className="mb-8">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-4"
              >
                <span className="text-gray-900">Your Local</span>
                <br />
                <span className="text-gradient">Marketplace</span>
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl md:text-3xl font-medium text-gray-500"
              >
                Reimagined.
              </motion.h2>
            </div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Buy, sell, and discover amazing deals in your neighborhood. 
              The fastest, safest way to connect with your local community.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex items-center justify-center gap-3 px-8 py-4 rounded-2xl gradient-primary text-white font-semibold shadow-xl shadow-primary-start/30 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-primary-end to-primary-start opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Apple size={24} variant="Bold" className="relative z-10" />
                <div className="relative z-10 text-left">
                  <div className="text-xs opacity-80">Download on the</div>
                  <div className="text-sm font-bold -mt-0.5">App Store</div>
                </div>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gray-900 text-white font-semibold shadow-xl shadow-gray-900/20 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <GooglePlay size={24} variant="Bold" className="relative z-10" />
                <div className="relative z-10 text-left">
                  <div className="text-xs opacity-80">Get it on</div>
                  <div className="text-sm font-bold -mt-0.5">Google Play</div>
                </div>
              </motion.button>
            </motion.div>

            {/* Social Proof Mini */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-center gap-6 justify-center lg:justify-start"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600"
                  >
                    {['S', 'M', 'J', 'A', 'K'][i - 1]}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star1 key={i} size={14} variant="Bold" className="text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  <span className="font-bold text-gray-900">10,000+</span> happy users
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Premium Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotateY: -15 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:justify-end perspective-1000"
          >
            <div className="relative">
              {/* Glow Effect Behind Phone */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-start to-primary-end rounded-[3rem] blur-3xl opacity-30 scale-90" />
              
              {/* Phone Container with 3D Effect */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                {/* Phone Frame */}
                <div className="relative w-[280px] md:w-[320px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl shadow-black/40">
                  {/* Phone Inner */}
                  <div className="relative bg-white rounded-[2.5rem] overflow-hidden">
                    {/* Dynamic Island */}
                    <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-28 h-7 bg-black rounded-full z-20 flex items-center justify-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gray-800" />
                      <div className="w-3 h-3 rounded-full bg-gray-800 ring-1 ring-gray-700" />
                    </div>
                    
                    {/* Screen Content */}
                    <div className="aspect-[9/19.5] bg-gradient-to-br from-[#FAFBFC] to-white">
                      {/* Status Bar */}
                      <div className="flex justify-between items-center px-8 pt-14 pb-4">
                        <span className="text-xs font-semibold text-gray-900">9:41</span>
                        <div className="flex items-center gap-1">
                          <div className="w-4 h-2 bg-gray-900 rounded-sm" />
                        </div>
                      </div>
                      
                      {/* App Content Preview */}
                      <div className="px-5 space-y-4">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-gray-500">Good morning</p>
                            <p className="text-sm font-bold text-gray-900">Sarah 👋</p>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-start to-primary-end" />
                        </div>
                        
                        {/* Search Bar */}
                        <div className="bg-gray-100 rounded-xl px-3 py-2.5 flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-gray-300" />
                          <span className="text-xs text-gray-400">Search nearby...</span>
                        </div>
                        
                        {/* Categories */}
                        <div className="flex gap-2">
                          {['🛍️', '💼', '🏠', '🎫'].map((emoji, i) => (
                            <div
                              key={i}
                              className={`flex-1 aspect-square rounded-xl flex items-center justify-center text-lg ${
                                i === 0 ? 'bg-gradient-to-br from-primary-start to-primary-end' : 'bg-gray-100'
                              }`}
                            >
                              {emoji}
                            </div>
                          ))}
                        </div>
                        
                        {/* Listing Cards */}
                        <div className="space-y-2">
                          {[
                            { title: 'Vintage Chair', price: '$45', color: 'from-amber-100 to-orange-100' },
                            { title: 'iPhone 14 Pro', price: '$699', color: 'from-blue-100 to-indigo-100' },
                          ].map((item, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 1 + i * 0.2 }}
                              className="flex items-center gap-3 bg-white rounded-xl p-2 shadow-sm border border-gray-100"
                            >
                              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color}`} />
                              <div className="flex-1">
                                <p className="text-xs font-semibold text-gray-900">{item.title}</p>
                                <p className="text-xs text-gray-500">0.3 mi away</p>
                              </div>
                              <span className="text-xs font-bold text-primary-start">{item.price}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Bottom Nav */}
                      <div className="absolute bottom-0 inset-x-0 bg-white border-t border-gray-100 px-6 py-3">
                        <div className="flex justify-between items-center">
                          {['🏠', '🔍', '➕', '💬', '👤'].map((emoji, i) => (
                            <div
                              key={i}
                              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                i === 2 ? 'bg-gradient-to-br from-primary-start to-primary-end text-white scale-110 shadow-lg' : ''
                              }`}
                            >
                              <span className={i === 2 ? 'text-white text-lg' : 'text-lg'}>{emoji}</span>
                            </div>
                          ))}
                        </div>
                        {/* Home Indicator */}
                        <div className="w-32 h-1 bg-gray-900 rounded-full mx-auto mt-3" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Notification */}
                <motion.div
                  initial={{ opacity: 0, x: 50, y: 20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.6 }}
                  className="absolute -right-4 top-1/4 bg-white rounded-2xl p-3 shadow-xl shadow-black/10 border border-gray-100"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-sm">💰</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Sold!</p>
                      <p className="text-[10px] text-gray-500">Vintage Chair • $45</p>
                    </div>
                  </div>
                </motion.div>
                
                {/* Floating Message */}
                <motion.div
                  initial={{ opacity: 0, x: -50, y: -20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 1.8, duration: 0.6 }}
                  className="absolute -left-4 bottom-1/3 bg-white rounded-2xl p-3 shadow-xl shadow-black/10 border border-gray-100"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-sm">💬</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">New message</p>
                      <p className="text-[10px] text-gray-500">"Is this still available?"</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-gray-400"
        >
          <span className="text-xs font-medium uppercase tracking-wider">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-primary-start"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

