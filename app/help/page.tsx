'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, SearchNormal, Add, Minus, Home2, MessageQuestion } from 'iconsax-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const faqCategories = [
  {
    title: 'Getting Started',
    faqs: [
      {
        question: 'How do I create an account?',
        answer: 'Download the nabsta app from the App Store or Google Play. Open the app and tap "Get Started." Enter your phone number to receive a verification code. Once verified, complete your profile by adding your name, photo, and location. That\'s it – you\'re ready to start buying and selling!'
      },
      {
        question: 'Is nabsta free to use?',
        answer: 'Yes! nabsta is completely free to download and use. There are no fees for listing items, browsing, or messaging other users. We believe in making local commerce accessible to everyone.'
      },
      {
        question: 'What areas does nabsta serve?',
        answer: 'nabsta is a hyperlocal marketplace, meaning it focuses on connecting buyers and sellers within the same neighborhood or local area. The app uses your location to show you items nearby, typically within a 10-25 mile radius.'
      },
      {
        question: 'Do I need to verify my identity?',
        answer: 'Phone verification is required to create an account. This helps us maintain a safe community and reduces fake accounts. Additional verification options may be available to increase trust with other users.'
      },
    ]
  },
  {
    title: 'Buying',
    faqs: [
      {
        question: 'How do I find items near me?',
        answer: 'Open the app and browse the home feed to see items listed nearby. You can use the search bar to find specific items, filter by category, or adjust the distance radius in your settings to see items further away.'
      },
      {
        question: 'How do I contact a seller?',
        answer: 'When you find an item you\'re interested in, tap on the listing to view details. Then tap the "Message" button to start a conversation with the seller. You can ask questions, negotiate price, or arrange a meetup.'
      },
      {
        question: 'What payment methods are accepted?',
        answer: 'Payment is arranged directly between buyers and sellers. Common methods include cash, Venmo, PayPal, Zelle, or other peer-to-peer payment apps. We recommend using secure payment methods and never sending money before seeing the item.'
      },
      {
        question: 'Can I make an offer below the listed price?',
        answer: 'Yes! Many sellers are open to negotiation. Use the messaging feature to make an offer. Be respectful and reasonable with your offers. If a seller has marked their listing as "Firm," they may not be open to negotiation.'
      },
    ]
  },
  {
    title: 'Selling',
    faqs: [
      {
        question: 'How do I list an item for sale?',
        answer: 'Tap the "+" button in the app to create a new listing. Take clear photos of your item, write a detailed description, set your price, and choose a category. Review your listing and tap "Post" to make it live. Your item will be visible to nearby users immediately.'
      },
      {
        question: 'How should I price my items?',
        answer: 'Research similar items on nabsta and other marketplaces to get an idea of fair pricing. Consider the item\'s condition, age, and original price. Pricing competitively will help your items sell faster. You can always adjust the price later if needed.'
      },
      {
        question: 'How do I edit or delete a listing?',
        answer: 'Go to your profile and tap on "My Listings." Find the listing you want to modify and tap on it. You\'ll see options to edit the details, mark as sold, or delete the listing entirely.'
      },
      {
        question: 'What items can I sell on nabsta?',
        answer: 'You can sell most legal items including furniture, electronics, clothing, vehicles, home goods, and more. Prohibited items include weapons, drugs, counterfeit goods, and illegal items. See our Terms of Service for a complete list of prohibited items.'
      },
    ]
  },
  {
    title: 'Safety & Trust',
    faqs: [
      {
        question: 'How do I stay safe when meeting buyers/sellers?',
        answer: 'Always meet in public, well-lit places during daylight hours. Police station parking lots are ideal. Bring a friend if possible. Trust your instincts – if something feels wrong, don\'t proceed. Never share personal financial information, and inspect items before paying.'
      },
      {
        question: 'How do I report a suspicious user or listing?',
        answer: 'Tap the three dots (...) on any listing or user profile and select "Report." Choose the reason for your report and provide any additional details. Our team reviews all reports and takes appropriate action to keep the community safe.'
      },
      {
        question: 'What if I have a problem with a transaction?',
        answer: 'If you encounter an issue, first try to resolve it directly with the other party through messaging. If that doesn\'t work, you can report the user or contact our support team at nidrosoft@outlook.com. While nabsta facilitates connections, transactions are between users.'
      },
      {
        question: 'Are users verified?',
        answer: 'All users must verify their phone number to create an account. You can see user ratings and reviews from previous transactions. Look for users with positive feedback and completed transactions for added confidence.'
      },
    ]
  },
  {
    title: 'Account & Settings',
    faqs: [
      {
        question: 'How do I change my location?',
        answer: 'Go to Settings > Location and update your address or enable automatic location detection. Your location determines which listings you see and where your items appear to other users.'
      },
      {
        question: 'How do I delete my account?',
        answer: 'Go to Settings > Account > Delete Account. You\'ll be asked to confirm your decision. Once deleted, your profile, listings, and messages will be permanently removed. This action cannot be undone.'
      },
      {
        question: 'How do I manage notifications?',
        answer: 'Go to Settings > Notifications to customize which alerts you receive. You can toggle notifications for messages, listing updates, price drops, and promotional content.'
      },
      {
        question: 'I forgot my login – how do I recover my account?',
        answer: 'On the login screen, tap "Need help signing in?" and enter your phone number. We\'ll send a verification code to help you regain access to your account.'
      },
    ]
  },
]

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('')
  const [openFaq, setOpenFaq] = useState<string | null>(null)

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id)
  }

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
              <span className="text-gray-300">Help Center</span>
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
                  <MessageQuestion size={28} className="text-white" variant="Bold" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white">
                  Help Center
                </h1>
              </div>
              <p className="text-xl text-gray-300 mt-4 max-w-2xl">
                Find answers to common questions about using nabsta
              </p>
            </motion.div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <div className="relative">
              <SearchNormal size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white border border-gray-200 focus:outline-none focus:border-primary-start focus:ring-2 focus:ring-primary-start/20 transition-all"
              />
            </div>
          </motion.div>

          {/* FAQ Categories */}
          <div className="space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + categoryIndex * 0.05 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-bold text-gray-900">{category.title}</h2>
                </div>
                <div className="divide-y divide-gray-100">
                  {category.faqs
                    .filter(faq => 
                      searchQuery === '' || 
                      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map((faq, faqIndex) => {
                      const faqId = `${categoryIndex}-${faqIndex}`
                      const isOpen = openFaq === faqId
                      return (
                        <div key={faqIndex} className="p-6">
                          <button
                            onClick={() => toggleFaq(faqId)}
                            className="w-full flex items-start justify-between gap-4 text-left"
                          >
                            <span className="font-semibold text-gray-900">{faq.question}</span>
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                              {isOpen ? (
                                <Minus size={14} className="text-gray-600" />
                              ) : (
                                <Add size={14} className="text-gray-600" />
                              )}
                            </span>
                          </button>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="mt-4 text-gray-600 leading-relaxed"
                            >
                              {faq.answer}
                            </motion.div>
                          )}
                        </div>
                      )
                    })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Still Need Help */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2">Still need help?</h3>
            <p className="text-gray-600 mb-4">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-white font-semibold"
            >
              Contact Support
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
