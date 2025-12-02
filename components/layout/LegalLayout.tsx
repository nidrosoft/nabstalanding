'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Home2, DocumentText, Calendar, Sms } from 'iconsax-react'
import Navbar from './Navbar'
import Footer from './Footer'

interface TableOfContentsItem {
  id: string
  title: string
}

interface LegalLayoutProps {
  title: string
  subtitle?: string
  lastUpdated: string
  icon?: React.ReactNode
  tableOfContents?: TableOfContentsItem[]
  children: React.ReactNode
}

export default function LegalLayout({ 
  title, 
  subtitle,
  lastUpdated, 
  icon,
  tableOfContents,
  children 
}: LegalLayoutProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Hero Header */}
        <section className="relative bg-gray-900 pt-32 pb-20 overflow-hidden">
          {/* Background Elements */}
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
            {/* Breadcrumb Navigation */}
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
              <span className="text-gray-300">{title}</span>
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

            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-4">
                {icon && (
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-start to-primary-end flex items-center justify-center">
                    {icon}
                  </div>
                )}
                <div>
                  <h1 className="text-4xl md:text-5xl font-black text-white">
                    {title}
                  </h1>
                </div>
              </div>
              
              {subtitle && (
                <p className="text-xl text-gray-300 mt-4 max-w-2xl">
                  {subtitle}
                </p>
              )}

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>Last updated: {lastUpdated}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DocumentText size={16} />
                  <span>Legal Document</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Content Area */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Sidebar - Table of Contents */}
              {tableOfContents && tableOfContents.length > 0 && (
                <motion.aside
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="lg:col-span-1"
                >
                  <div className="sticky top-28 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <DocumentText size={18} className="text-primary-start" />
                      Table of Contents
                    </h3>
                    <nav className="space-y-2">
                      {tableOfContents.map((item, i) => (
                        <a
                          key={i}
                          href={`#${item.id}`}
                          className="block text-sm text-gray-600 hover:text-primary-start hover:pl-2 transition-all py-1 border-l-2 border-transparent hover:border-primary-start pl-3"
                        >
                          {item.title}
                        </a>
                      ))}
                    </nav>
                  </div>
                </motion.aside>
              )}

              {/* Main Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className={tableOfContents && tableOfContents.length > 0 ? 'lg:col-span-3' : 'lg:col-span-4 max-w-4xl mx-auto'}
              >
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
                  <div className="legal-content">
                    {children}
                  </div>
                </div>

                {/* Contact Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-white"
                >
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                        <Sms size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Have Questions?</h3>
                        <p className="text-gray-400">We're here to help with any concerns</p>
                      </div>
                    </div>
                    <a 
                      href="mailto:nidrosoft@outlook.com" 
                      className="px-6 py-3 rounded-xl bg-white text-gray-900 font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Contact Support
                    </a>
                  </div>
                </motion.div>

                {/* Quick Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 grid sm:grid-cols-3 gap-4"
                >
                  <Link 
                    href="/privacy" 
                    className="p-4 bg-white rounded-xl border border-gray-100 hover:border-primary-start/50 hover:shadow-md transition-all group"
                  >
                    <h4 className="font-semibold text-gray-900 group-hover:text-primary-start transition-colors">Privacy Policy</h4>
                    <p className="text-sm text-gray-500 mt-1">How we handle your data</p>
                  </Link>
                  <Link 
                    href="/terms" 
                    className="p-4 bg-white rounded-xl border border-gray-100 hover:border-primary-start/50 hover:shadow-md transition-all group"
                  >
                    <h4 className="font-semibold text-gray-900 group-hover:text-primary-start transition-colors">Terms of Service</h4>
                    <p className="text-sm text-gray-500 mt-1">Rules and guidelines</p>
                  </Link>
                  <Link 
                    href="/help" 
                    className="p-4 bg-white rounded-xl border border-gray-100 hover:border-primary-start/50 hover:shadow-md transition-all group"
                  >
                    <h4 className="font-semibold text-gray-900 group-hover:text-primary-start transition-colors">Help Center</h4>
                    <p className="text-sm text-gray-500 mt-1">Find answers to questions</p>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
