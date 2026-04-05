import { useEffect, useRef } from 'react'
import './Hero.css'

function IceCrystalSVG({ className }) {
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="iceGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8F6FF" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#C8E6F5" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#7BC8F0" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="iceGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#C8E6F5" stopOpacity="0.1" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="8" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="sphereGrad" cx="35%" cy="30%">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="40%" stopColor="#C8E6F5" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#5BA8D4" stopOpacity="0.15" />
        </radialGradient>
        <radialGradient id="innerGlow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#C8E6F5" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#C8E6F5" stopOpacity="0" />
        </radialGradient>
        <clipPath id="sphereClip">
          <circle cx="200" cy="200" r="140" />
        </clipPath>
      </defs>

      {/* Outer ambient glow */}
      <circle cx="200" cy="200" r="150" fill="url(#innerGlow)" />

      {/* Main sphere */}
      <circle cx="200" cy="200" r="140" fill="url(#iceGrad1)" filter="url(#glow)" />

      {/* Sphere surface highlights */}
      <circle cx="200" cy="200" r="140" fill="url(#sphereGrad)" />

      {/* Primary highlight */}
      <ellipse cx="155" cy="148" rx="38" ry="24" fill="white" opacity="0.5" transform="rotate(-25 155 148)" />
      <ellipse cx="148" cy="142" rx="18" ry="10" fill="white" opacity="0.7" transform="rotate(-25 148 142)" />

      {/* Secondary highlight */}
      <ellipse cx="255" cy="260" rx="20" ry="12" fill="white" opacity="0.15" transform="rotate(15 255 260)" />

      {/* Internal facets */}
      <g clipPath="url(#sphereClip)" opacity="0.25">
        <line x1="200" y1="60" x2="200" y2="340" stroke="white" strokeWidth="0.5" />
        <line x1="60" y1="200" x2="340" y2="200" stroke="white" strokeWidth="0.5" />
        <line x1="101" y1="101" x2="299" y2="299" stroke="white" strokeWidth="0.5" />
        <line x1="299" y1="101" x2="101" y2="299" stroke="white" strokeWidth="0.5" />
        <circle cx="200" cy="200" r="70" stroke="white" strokeWidth="0.5" fill="none" />
        <circle cx="200" cy="200" r="110" stroke="white" strokeWidth="0.5" fill="none" />
      </g>

      {/* Rim edge */}
      <circle cx="200" cy="200" r="140" stroke="url(#iceGrad2)" strokeWidth="1" fill="none" />
      <circle cx="200" cy="200" r="139" stroke="white" strokeWidth="0.3" fill="none" opacity="0.4" />

      {/* Floating particles */}
      <circle cx="130" cy="130" r="2" fill="#C8E6F5" opacity="0.6" filter="url(#softGlow)" />
      <circle cx="280" cy="150" r="1.5" fill="white" opacity="0.5" />
      <circle cx="160" cy="290" r="1.5" fill="#C8E6F5" opacity="0.4" />
      <circle cx="300" cy="270" r="2" fill="white" opacity="0.3" filter="url(#softGlow)" />
    </svg>
  )
}

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return

    const onMouseMove = (e) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / rect.width
      const dy = (e.clientY - cy) / rect.height

      const sphere = el.querySelector('.hero__sphere-wrap')
      if (sphere) {
        sphere.style.transform = `translate(${dx * 18}px, ${dy * 12}px)`
      }
    }

    const onScroll = () => {
      const y = window.scrollY
      const parallax = el.querySelector('.hero__bg')
      if (parallax) {
        parallax.style.transform = `translateY(${y * 0.35}px)`
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section id="hero" className="hero" ref={heroRef}>
      {/* Animated background */}
      <div className="hero__bg">
        <div className="hero__bg-grid" />
        <div className="hero__bg-radial" />
        <div className="hero__bg-radial hero__bg-radial--2" />
        <div className="hero__scan-line" />
      </div>

      {/* Main content */}
      <div className="hero__content">
        <div className="hero__left">
          <p className="hero__eyebrow reveal">
            <span className="section-label">Est. in Riyadh</span>
          </p>

          <h1 className="hero__heading reveal reveal-delay-1">
            Ice
            <br />
            <em>Reimagined</em>
            <br />
            for the
            <br />
            Discerning.
          </h1>

          <p className="hero__subtext reveal reveal-delay-2">
            Handcrafted from pure, directionally-frozen water —
            each piece optically clear, architecturally precise.
          </p>

          <div className="hero__actions reveal reveal-delay-3">
            <a href="#collection" className="btn-primary">
              View Collection
            </a>
            <a href="#craft" className="btn-ghost">
              The Craft
            </a>
          </div>

          <div className="hero__metrics reveal reveal-delay-4">
            <div className="hero__metric">
              <span className="hero__metric-num">100%</span>
              <span className="hero__metric-label">Crystal Clear</span>
            </div>
            <div className="hero__metric-divider" />
            <div className="hero__metric">
              <span className="hero__metric-num">0</span>
              <span className="hero__metric-label">Impurities</span>
            </div>
            <div className="hero__metric-divider" />
            <div className="hero__metric">
              <span className="hero__metric-num">2×</span>
              <span className="hero__metric-label">Slower Melt</span>
            </div>
          </div>
        </div>

        <div className="hero__right">
          <div className="hero__sphere-wrap">
            <IceCrystalSVG className="hero__sphere-svg" />
            <div className="hero__sphere-ring hero__sphere-ring--1" />
            <div className="hero__sphere-ring hero__sphere-ring--2" />
            <div className="hero__sphere-shadow" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>

      {/* Corner marks */}
      <div className="hero__corner hero__corner--tl" />
      <div className="hero__corner hero__corner--tr" />
      <div className="hero__corner hero__corner--bl" />
      <div className="hero__corner hero__corner--br" />
    </section>
  )
}
