import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Statement from './components/Statement'
import Collection from './components/Collection'
import Craft from './components/Craft'
import Purity from './components/Purity'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // Initialize reveal observer for hero section (which doesn't use useReveal hook)
  useEffect(() => {
    const heroReveals = document.querySelectorAll('.hero .reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    // Trigger hero reveals immediately with staggered delay
    heroReveals.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('visible')
      }, i * 150 + 300)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Statement />
        <Collection />
        <Craft />
        <Purity />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
