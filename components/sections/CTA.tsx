'use client'

import { motion } from 'framer-motion'
import { Apple, GooglePlay, Star1 } from 'iconsax-react'

export default function CTA() {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      {/* Premium Dark Background */}
      <div className="absolute inset-0 bg-gray-900">
        {/* Gradient Orbs */}
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary-start/30 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-primary-end/30 rounded-full blur-[120px]"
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

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white text-sm font-medium mb-8"
          >
            <span className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star1 key={i} size={12} variant="Bold" className="text-amber-400" />
              ))}
            </span>
            <span>Rated 4.9 by 10,000+ users</span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-[1.1]"
          >
            Ready to join the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-start to-primary-end">
              revolution
            </span>
            ?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto"
          >
            Download nabsta today and discover a better way to buy and sell in your neighborhood. It's free.
          </motion.p>

          {/* Download Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-white text-gray-900 font-semibold shadow-2xl shadow-white/10 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Apple size={28} variant="Bold" className="relative z-10" />
              <div className="relative z-10 text-left">
                <div className="text-xs text-gray-500">Download on the</div>
                <div className="text-base font-bold -mt-0.5">App Store</div>
              </div>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-white text-gray-900 font-semibold shadow-2xl shadow-white/10 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity" />
              <GooglePlay size={28} variant="Bold" className="relative z-10" />
              <div className="relative z-10 text-left">
                <div className="text-xs text-gray-500">Get it on</div>
                <div className="text-base font-bold -mt-0.5">Google Play</div>
              </div>
            </motion.button>
          </motion.div>

          {/* QR Code Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="inline-block"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <div className="flex items-center gap-8">
                {/* QR Code */}
                <div className="bg-white rounded-2xl p-4">
                  <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                    {/* QR Code Pattern */}
                    <div className="grid grid-cols-5 gap-1">
                      {Array.from({ length: 25 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-4 h-4 rounded-sm ${
                            Math.random() > 0.5 ? 'bg-gray-900' : 'bg-transparent'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Text */}
                <div className="text-left">
                  <p className="text-white font-semibold mb-1">Scan to download</p>
                  <p className="text-gray-400 text-sm">Point your camera at the QR code</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-gray-500 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-500" />
              </div>
              <span>Free to download</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
              </div>
              <span>No hidden fees</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
              </div>
              <span>Cancel anytime</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

