'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Sms, MessageQuestion, Warning2, Briefcase, Clock, Home2, Call } from 'iconsax-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const contactOptions = [
  {
    icon: MessageQuestion,
    title: 'General Inquiries',
    description: 'Questions about nabsta, partnerships, or press inquiries.',
    email: 'nidrosoft@outlook.com',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Warning2,
    title: 'Technical Support',
    description: 'Report bugs, technical issues, or get help with the app.',
    email: 'nidrosoft@outlook.com',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Briefcase,
    title: 'Business & Partnerships',
    description: 'Interested in partnering with nabsta? Let\'s talk.',
    email: 'nidrosoft@outlook.com',
    gradient: 'from-amber-500 to-orange-500',
  },
]

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Hero Header */}
        <section className="relative bg-gray-900 pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-gray-950" />
            <motion.div
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 right-1/4 w-96 h-96 bg-primary-start/10 rounded-full blur-3xl"
            />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-sm text-gray-400 mb-8"
            >
              <Link href="/" className="flex items-center gap-1 hover:text-white transition-colors">
                <Home2 size={16} />
                <span>Home</span>
              </Link>
              <span>/</span>
              <span className="text-gray-300">Contact</span>
            </motion.nav>

            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all group"
              >
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                <span>Back to Home</span>
              </Link>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-start to-primary-end flex items-center justify-center">
                  <Call size={28} className="text-white" variant="Bold" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white">
                  Get in Touch
                </h1>
              </div>
              <p className="text-xl text-gray-300 mt-4 max-w-2xl">
                Have a question, feedback, or need help? We're here for you. 
                Choose the best way to reach us below.
              </p>
            </motion.div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          {/* Contact Options */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {contactOptions.map((option, i) => {
              const Icon = option.icon
              return (
                <motion.a
                  key={i}
                  href={`mailto:${option.email}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${option.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon size={28} className="text-white" variant="Bold" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{option.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{option.description}</p>
                  <span className="text-primary-start font-semibold text-sm">
                    {option.email} →
                  </span>
                </motion.a>
              )
            })}
          </div>

          {/* Main Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="grid md:grid-cols-2">
              {/* Contact Info */}
              <div className="p-8 md:p-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-start/10 flex items-center justify-center flex-shrink-0">
                      <Sms size={20} className="text-primary-start" variant="Bold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                      <a 
                        href="mailto:nidrosoft@outlook.com" 
                        className="text-gray-600 hover:text-primary-start transition-colors"
                      >
                        nidrosoft@outlook.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-start/10 flex items-center justify-center flex-shrink-0">
                      <Clock size={20} className="text-primary-start" variant="Bold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Response Time</h4>
                      <p className="text-gray-600">
                        We typically respond within 24-48 hours
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-3">Follow Us</h4>
                  <div className="flex gap-3">
                    <a 
                      href="https://instagram.com/nabsta" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <span className="text-lg">📸</span>
                    </a>
                    <a 
                      href="https://facebook.com/nabsta" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <span className="text-lg">👍</span>
                    </a>
                    <a 
                      href="https://twitter.com/nabsta" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <span className="text-lg">🐦</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* FAQ Quick Links */}
              <div className="bg-gray-50 p-8 md:p-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Before You Contact Us</h2>
                <p className="text-gray-600 mb-6">
                  Check out these resources that might answer your question:
                </p>
                <div className="space-y-3">
                  <Link 
                    href="/help" 
                    className="block p-4 bg-white rounded-xl border border-gray-200 hover:border-primary-start/50 hover:shadow-sm transition-all"
                  >
                    <h4 className="font-semibold text-gray-900">Help Center</h4>
                    <p className="text-sm text-gray-600">Find answers to common questions</p>
                  </Link>
                  <Link 
                    href="/safety" 
                    className="block p-4 bg-white rounded-xl border border-gray-200 hover:border-primary-start/50 hover:shadow-sm transition-all"
                  >
                    <h4 className="font-semibold text-gray-900">Safety Tips</h4>
                    <p className="text-sm text-gray-600">Learn how to stay safe on nabsta</p>
                  </Link>
                  <Link 
                    href="/community" 
                    className="block p-4 bg-white rounded-xl border border-gray-200 hover:border-primary-start/50 hover:shadow-sm transition-all"
                  >
                    <h4 className="font-semibold text-gray-900">Community Guidelines</h4>
                    <p className="text-sm text-gray-600">Understand our community standards</p>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
