'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Star1, ArrowLeft2, ArrowRight2, QuoteUp } from 'iconsax-react'

const testimonials = [
  {
    text: "I sold my old furniture in less than 24 hours. The app is so intuitive and the local community is amazing!",
    rating: 5,
    author: 'Sarah Mitchell',
    role: 'Small Business Owner',
    location: 'San Diego, CA',
    avatar: 'SM',
    color: 'from-violet-500 to-purple-600',
  },
  {
    text: "Finally, a marketplace that actually feels local. Found an amazing vintage couch just 2 blocks away!",
    rating: 5,
    author: 'Mike Thompson',
    role: 'Interior Designer',
    location: 'Los Angeles, CA',
    avatar: 'MT',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    text: "The chat feature is game-changing. Real-time messaging made negotiating so much easier.",
    rating: 5,
    author: 'Jessica Lee',
    role: 'Marketing Manager',
    location: 'Austin, TX',
    avatar: 'JL',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    text: "Made $2,000 in my first month selling things I didn't need anymore. This app pays for itself!",
    rating: 5,
    author: 'David Kim',
    role: 'Software Engineer',
    location: 'Miami, FL',
    avatar: 'DK',
    color: 'from-amber-500 to-orange-500',
  },
  {
    text: "The safety features give me peace of mind. Verified profiles and suggested meetup spots are brilliant.",
    rating: 5,
    author: 'Emily Chen',
    role: 'Teacher',
    location: 'Seattle, WA',
    avatar: 'EC',
    color: 'from-pink-500 to-rose-500',
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const navigate = (dir: number) => {
    setDirection(dir)
    if (dir === 1) {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    } else {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
  }

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-[#FAFBFC] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-start/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold mb-6"
          >
            <Star1 size={16} variant="Bold" />
            TESTIMONIALS
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
            Loved by <span className="text-gradient">thousands</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our community has to say.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Main Card */}
          <div className="relative h-[400px] md:h-[350px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <div className="h-full bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-black/5 border border-gray-100">
                  <div className="flex flex-col h-full">
                    {/* Quote Icon */}
                    <div className="mb-6">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${testimonials[currentIndex].color} flex items-center justify-center`}>
                        <QuoteUp size={24} className="text-white" variant="Bold" />
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05, duration: 0.2 }}
                        >
                          <Star1 size={20} className="text-amber-400" variant="Bold" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-xl md:text-2xl font-medium text-gray-900 mb-8 leading-relaxed flex-1">
                      "{testimonials[currentIndex].text}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${testimonials[currentIndex].color} flex items-center justify-center text-white font-bold text-lg`}>
                          {testimonials[currentIndex].avatar}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">{testimonials[currentIndex].author}</div>
                          <div className="text-sm text-gray-500">{testimonials[currentIndex].role}</div>
                          <div className="text-sm text-gray-400">{testimonials[currentIndex].location}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1)
                    setCurrentIndex(index)
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? 'w-8 bg-gradient-to-r from-primary-start to-primary-end'
                      : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(-1)}
                className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center hover:border-primary-start/50 hover:shadow-lg transition-all"
              >
                <ArrowLeft2 size={20} className="text-gray-600" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(1)}
                className="w-12 h-12 rounded-xl bg-gray-900 flex items-center justify-center hover:bg-gray-800 transition-all"
              >
                <ArrowRight2 size={20} className="text-white" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-gray-200"
        >
          {[
            { value: '10K+', label: 'Happy Users' },
            { value: '4.9', label: 'App Store Rating' },
            { value: '50K+', label: 'Items Sold' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

