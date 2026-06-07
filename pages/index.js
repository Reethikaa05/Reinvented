import Head from 'next/head'
import { useEffect } from 'react'
import dynamic from 'next/dynamic'

import Navbar   from '../components/Navbar'
import Hero     from '../components/Hero'
import Ticker   from '../components/Ticker'
import Projects from '../components/Projects'
import Stats    from '../components/Stats'
import Features from '../components/Features'
import Quote    from '../components/Quote'
import Stories  from '../components/Stories'
import CTA      from '../components/CTA'
import Footer   from '../components/Footer'

// Cursor only on client (SSR safe)
const Cursor = dynamic(() => import('../components/Cursor'), { ssr: false })

export default function Home() {
  // Parallax scroll effect on hero orbs
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      const orbs = document.querySelectorAll('.orb')
      orbs.forEach((orb, i) => {
        const speed = 0.08 + i * 0.04
        orb.style.transform = `translate(0, ${scrollY * speed}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Head>
        <title>Reinvented — Together We Reinvented The Web</title>
        <meta name='description' content='A creative studio crafting digital experiences that push boundaries.' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='' />
      </Head>

      {/* Noise overlay */}
      <div className='noise' />

      {/* Custom cursor */}
      <Cursor />

      <div className='page-wrapper'>
        <Navbar />
        <main>
          <Hero />
          <Ticker />
          <Projects />
          <Stats />
          <Features />
          <Quote />
          <Stories />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  )
}
