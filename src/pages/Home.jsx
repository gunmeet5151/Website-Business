import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import TrustStrip from '../sections/TrustStrip'
import WhyUs from '../sections/WhyUs'
import Services from '../sections/Services'
import Gallery from '../sections/Gallery'
import Process from '../sections/Process'
import Testimonials from '../sections/Testimonials'
import Pricing from '../sections/Pricing'
import FAQ from '../sections/FAQ'
import Contact from '../sections/Contact'
import BackToTop from '../components/BackToTop'

export default function Home() {
  useEffect(() => {
    document.title = 'SOCHSMART — Websites That Grow Businesses'
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <TrustStrip />
      <WhyUs />
      <Services />
      <Gallery />
      <Process />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  )
}
