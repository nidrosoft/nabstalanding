'use client'

import { motion } from 'framer-motion'
import { ShoppingCart, Briefcase, Home, Ticket, Setting2, DocumentText, ArrowRight } from 'iconsax-react'

const categories = [
  {
    name: 'For Sale',
    description: 'Buy & sell anything locally',
    icon: ShoppingCart,
    gradient: 'from-emerald-500 to-teal-600',
    bgGradient: 'from-emerald-50 to-teal-50',
    status: 'active',
    count: '12.5K+',
  },
  {
    name: 'Jobs',
    description: 'Find local opportunities',
    icon: Briefcase,
    gradient: 'from-blue-500 to-indigo-600',
    bgGradient: 'from-blue-50 to-indigo-50',
    status: 'coming-soon',
    count: 'Soon',
  },
  {
    name: 'Rentals',
    description: 'Homes & apartments',
    icon: Home,
    gradient: 'from-purple-500 to-violet-600',
    bgGradient: 'from-purple-50 to-violet-50',
    status: 'coming-soon',
    count: 'Soon',
  },
  {
    name: 'Coupons',
    description: 'Local deals & discounts',
    icon: Ticket,
    gradient: 'from-amber-500 to-orange-600',
    bgGradient: 'from-amber-50 to-orange-50',
    status: 'coming-soon',
    count: 'Soon',
  },
  {
    name: 'Services',
    description: 'Hire local professionals',
    icon: Setting2,
    gradient: 'from-pink-500 to-rose-600',
    bgGradient: 'from-pink-50 to-rose-50',
    status: 'coming-soon',
    count: 'Soon',
  },
  {
    name: 'Community',
    description: 'Local news & events',
    icon: DocumentText,
    gradient: 'from-indigo-500 to-purple-600',
    bgGradient: 'from-indigo-50 to-purple-50',
    status: 'coming-soon',
    count: 'Soon',
  },
]

export default function Categories() {
  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-start/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold mb-6"
          >
            🚀 EXPANDING SOON
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
            One app for{' '}
            <span className="text-gradient">everything</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Starting with For Sale, we're building the ultimate local marketplace. 
            More categories coming soon.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, i) => {
            const Icon = category.icon
            const isActive = category.status === 'active'

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={isActive ? { y: -8, scale: 1.02 } : {}}
                className={`group relative ${!isActive ? 'opacity-70' : ''}`}
              >
                {/* Card */}
                <div className={`relative h-full bg-gradient-to-br ${category.bgGradient} rounded-3xl p-8 border border-gray-100 overflow-hidden transition-all duration-300 ${
                  isActive ? 'hover:shadow-xl hover:shadow-black/5 hover:border-transparent cursor-pointer' : ''
                }`}>
                  {/* Gradient Overlay on Hover */}
                  {isActive && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  )}

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-6 shadow-lg ${
                      isActive ? 'group-hover:scale-110 transition-transform duration-300' : ''
                    }`}>
                      <Icon size={32} className="text-white" variant="Bold" />
                    </div>

                    {/* Text */}
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-2xl font-bold text-gray-900">{category.name}</h3>
                      {isActive && (
                        <motion.div
                          className="w-3 h-3 rounded-full bg-green-500"
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [1, 0.7, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                      )}
                    </div>
                    <p className="text-gray-600 mb-4">{category.description}</p>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-bold ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                        {category.count} {isActive ? 'listings' : ''}
                      </span>
                      {isActive ? (
                        <motion.div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity`}
                          whileHover={{ scale: 1.1 }}
                        >
                          <ArrowRight size={20} className="text-white" />
                        </motion.div>
                      ) : (
                        <span className="px-3 py-1 bg-gray-200/50 text-gray-500 text-xs font-medium rounded-full">
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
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
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 mb-4">Want to be notified when new categories launch?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:border-primary-start focus:ring-2 focus:ring-primary-start/20 transition-all"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-primary-start/25"
            >
              Notify Me
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

