'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Heart, Shield, Location, People, Home2, Building } from 'iconsax-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const values = [
  {
    icon: Location,
    title: 'Hyperlocal First',
    description: 'We believe the best deals are in your own backyard. nabsta connects you with your neighbors, not strangers across the country.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Shield,
    title: 'Safety Always',
    description: 'Your safety is non-negotiable. We\'ve built multiple layers of protection so you can buy and sell with confidence.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Heart,
    title: 'Community Driven',
    description: 'We\'re building more than a marketplace – we\'re fostering connections between neighbors and strengthening local communities.',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: People,
    title: 'For Everyone',
    description: 'Whether you\'re decluttering, hunting for deals, or running a small business, nabsta is designed for you.',
    gradient: 'from-purple-500 to-indigo-500',
  },
]

const stats = [
  { value: '10K+', label: 'Active Users' },
  { value: '50K+', label: 'Items Listed' },
  { value: '25K+', label: 'Successful Sales' },
  { value: '4.9', label: 'App Store Rating' },
]

export default function About() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative bg-gray-900 pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-gray-950" />
            <motion.div
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 right-1/4 w-96 h-96 bg-primary-start/10 rounded-full blur-3xl"
            />
            <motion.div
              animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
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
              <span className="text-gray-300">About Us</span>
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
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-start to-primary-end flex items-center justify-center">
                  <Building size={28} className="text-white" variant="Bold" />
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
                  About Us
                </h1>
              </div>
              <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                nabsta is on a mission to make buying and selling in your neighborhood 
                simple, safe, and actually enjoyable.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg max-w-none"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 leading-relaxed">
                nabsta was born from a simple frustration: why is it so hard to buy and sell things locally? 
                Existing platforms felt cluttered, unsafe, and disconnected from the communities they served.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believed there had to be a better way. A way that puts your neighborhood first. 
                A way that makes meeting up feel safe, not sketchy. A way that turns strangers into neighbors.
              </p>
              <p className="text-gray-600 leading-relaxed">
                So we built nabsta – a hyperlocal marketplace designed from the ground up for the way 
                people actually want to buy and sell. No shipping hassles. No waiting weeks for delivery. 
                Just quick, easy transactions with people in your community.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, nabsta is helping thousands of people discover amazing deals, declutter their homes, 
                and connect with their neighbors. And we're just getting started.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What We Stand For</h2>
              <p className="text-xl text-gray-600">The principles that guide everything we do</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, i) => {
                const Icon = value.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-6`}>
                      <Icon size={28} className="text-white" variant="Bold" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">nabsta by the Numbers</h2>
              <p className="text-xl text-gray-600">Growing every day, one transaction at a time</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-black text-gradient mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Join the Community?
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Download nabsta today and discover what's for sale in your neighborhood.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.02 }}
                  className="px-8 py-4 rounded-xl gradient-primary text-white font-semibold"
                >
                  Download for iOS
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.02 }}
                  className="px-8 py-4 rounded-xl bg-white text-gray-900 font-semibold"
                >
                  Download for Android
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-gray-600 mb-6">
              Have questions, feedback, or just want to say hi? We'd love to hear from you.
            </p>
            <a 
              href="mailto:nidrosoft@outlook.com" 
              className="text-primary-start font-semibold text-lg hover:underline"
            >
              nidrosoft@outlook.com
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
