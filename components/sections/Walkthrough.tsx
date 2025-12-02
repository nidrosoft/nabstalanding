'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mobile, UserTick, SearchNormal, ShoppingCart, TickCircle } from 'iconsax-react'

const steps = [
  {
    number: '01',
    title: 'Download the App',
    description: 'Get nabsta from the App Store or Google Play. It takes less than a minute.',
    icon: Mobile,
    gradient: 'from-violet-500 to-purple-600',
    screen: {
      type: 'download',
      content: ['App Store', 'Google Play', 'Free Download'],
    },
  },
  {
    number: '02',
    title: 'Create Your Profile',
    description: 'Sign up with your phone number. No passwords, no hassle. Just you.',
    icon: UserTick,
    gradient: 'from-blue-500 to-cyan-500',
    screen: {
      type: 'profile',
      content: ['Phone Verification', 'Add Photo', 'Set Location'],
    },
  },
  {
    number: '03',
    title: 'Explore Nearby',
    description: 'Browse thousands of items in your neighborhood. Filter by category or distance.',
    icon: SearchNormal,
    gradient: 'from-emerald-500 to-teal-500',
    screen: {
      type: 'explore',
      content: ['Local Deals', 'Categories', 'Distance Filter'],
    },
  },
  {
    number: '04',
    title: 'Buy or Sell',
    description: 'Found something you love? Message the seller. Have something to sell? List it in 30 seconds.',
    icon: ShoppingCart,
    gradient: 'from-amber-500 to-orange-500',
    screen: {
      type: 'transaction',
      content: ['Quick Listing', 'Secure Chat', 'Easy Pickup'],
    },
  },
  {
    number: '05',
    title: 'Complete & Review',
    description: 'Meet up safely, complete the transaction, and leave a review. That\'s it!',
    icon: TickCircle,
    gradient: 'from-pink-500 to-rose-500',
    screen: {
      type: 'complete',
      content: ['Safe Meetup', 'Cash or Card', '5-Star Review'],
    },
  },
]

export default function Walkthrough() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="how-it-works" className="relative py-24 md:py-32 bg-gray-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-primary-start/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]"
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
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white text-sm font-semibold mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            HOW IT WORKS
          </motion.span>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.1]">
            Get started in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-start to-primary-end">
              5 simple steps
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From download to your first transaction — it's that simple. 
            No learning curve, just results.
          </p>
        </motion.div>

        {/* Steps Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Steps List */}
          <div className="space-y-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = activeStep === index
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setActiveStep(index)}
                  className={`group relative cursor-pointer p-6 rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/10 border border-white/20' 
                      : 'bg-white/5 border border-transparent hover:bg-white/10 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg ${
                      isActive ? 'scale-110' : 'group-hover:scale-105'
                    } transition-transform duration-300`}>
                      <Icon size={28} className="text-white" variant="Bold" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-sm font-bold ${isActive ? 'text-primary-start' : 'text-gray-500'}`}>
                          {step.number}
                        </span>
                        <h3 className="text-xl font-bold text-white">{step.title}</h3>
                      </div>
                      <p className={`text-sm leading-relaxed transition-colors ${
                        isActive ? 'text-gray-300' : 'text-gray-500'
                      }`}>
                        {step.description}
                      </p>
                    </div>

                    {/* Active Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute right-6 top-1/2 -translate-y-1/2 w-2 h-8 rounded-full bg-gradient-to-b from-primary-start to-primary-end"
                      />
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Right - Phone Mockup */}
          <div className="relative flex justify-center">
            {/* Glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${steps[activeStep].gradient} rounded-[3rem] blur-3xl opacity-20 scale-75`} />
            
            {/* Phone */}
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-[280px] md:w-[300px]"
              >
                <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl shadow-black/50">
                  <div className="relative bg-white rounded-[2.5rem] overflow-hidden">
                    {/* Dynamic Island */}
                    <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-full z-20" />
                    
                    {/* Screen */}
                    <div className={`aspect-[9/19.5] bg-gradient-to-br ${steps[activeStep].gradient}`}>
                      {/* Status Bar */}
                      <div className="flex justify-between items-center px-8 pt-14 pb-4">
                        <span className="text-xs font-semibold text-white/90">9:41</span>
                        <div className="w-4 h-2 bg-white/90 rounded-sm" />
                      </div>
                      
                      {/* Step Content */}
                      <div className="px-6 pt-8">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                          className="text-center mb-8"
                        >
                          <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                            {(() => {
                              const StepIcon = steps[activeStep].icon
                              return <StepIcon size={40} className="text-white" variant="Bold" />
                            })()}
                          </div>
                          <h4 className="text-xl font-bold text-white mb-2">
                            {steps[activeStep].title}
                          </h4>
                        </motion.div>
                        
                        {/* Feature Pills */}
                        <div className="space-y-3">
                          {steps[activeStep].screen.content.map((item, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3 + i * 0.1 }}
                              className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3"
                            >
                              <div className="w-6 h-6 rounded-full bg-white/30 flex items-center justify-center">
                                <TickCircle size={14} className="text-white" variant="Bold" />
                              </div>
                              <span className="text-sm font-medium text-white">{item}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Bottom Nav */}
                      <div className="absolute bottom-0 inset-x-0 bg-black/20 backdrop-blur-sm px-6 py-4">
                        <div className="w-32 h-1 bg-white/50 rounded-full mx-auto" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">Progress</span>
            <span className="text-sm font-bold text-white">{activeStep + 1} of {steps.length}</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-start to-primary-end rounded-full"
              initial={{ width: '20%' }}
              animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

