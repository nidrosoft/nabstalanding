import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import SocialProof from '@/components/sections/SocialProof'
import Problem from '@/components/sections/Problem'
import Solution from '@/components/sections/Solution'
import Features from '@/components/sections/Features'
import Walkthrough from '@/components/sections/Walkthrough'
import Trust from '@/components/sections/Trust'
import Testimonials from '@/components/sections/Testimonials'
import Categories from '@/components/sections/Categories'
import CTA from '@/components/sections/CTA'
import Footer from '@/components/layout/Footer'
import PageLoader from '@/components/ui/PageLoader'
import ScrollToTop from '@/components/ui/ScrollToTop'

export default function Home() {
  return (
    <>
      <PageLoader />
      <ScrollToTop />
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <SocialProof />
        <Problem />
        <Solution />
        <Features />
        <Walkthrough />
        <Trust />
        <Testimonials />
        <Categories />
        <CTA />
        <Footer />
      </main>
    </>
  )
}

