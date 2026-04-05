import { useReveal } from '../hooks/useReveal'
import './Purity.css'

const pillars = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
        <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="24" cy="24" r="2" fill="currentColor" />
        <line x1="24" y1="8" x2="24" y2="16" stroke="currentColor" strokeWidth="0.8" />
        <line x1="24" y1="32" x2="24" y2="40" stroke="currentColor" strokeWidth="0.8" />
        <line x1="8" y1="24" x2="16" y2="24" stroke="currentColor" strokeWidth="0.8" />
        <line x1="32" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="0.8" />
      </svg>
    ),
    title: 'Zero Turbidity',
    description:
      'Our ice measures 0 NTU on the nephelometric turbidity scale — scientifically indistinguishable from air when submerged.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M24 8 L24 36" stroke="currentColor" strokeWidth="0.8" />
        <path d="M16 16 Q24 28 32 16" stroke="currentColor" strokeWidth="0.8" fill="none" />
        <circle cx="24" cy="38" r="4" stroke="currentColor" strokeWidth="0.8" />
        <line x1="12" y1="24" x2="18" y2="24" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
        <line x1="30" y1="24" x2="36" y2="24" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      </svg>
    ),
    title: 'Slow Dilution',
    description:
      'Dense, pure ice melts at a controlled rate — protecting the integrity of your spirit while chilling it to the ideal serving temperature.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="12" y="12" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="0.8" />
        <rect x="17" y="17" width="14" height="14" rx="1" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
        <line x1="24" y1="8" x2="24" y2="12" stroke="currentColor" strokeWidth="0.8" />
        <line x1="24" y1="36" x2="24" y2="40" stroke="currentColor" strokeWidth="0.8" />
        <line x1="8" y1="24" x2="12" y2="24" stroke="currentColor" strokeWidth="0.8" />
        <line x1="36" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="0.8" />
      </svg>
    ),
    title: 'Geometric Mastery',
    description:
      'Precision-cut edges and perfectly smooth surfaces aren\'t just aesthetic — they reduce nucleation points that accelerate melting.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M24 10 L28 20 L39 20 L30 27 L33 38 L24 31 L15 38 L18 27 L9 20 L20 20 Z"
          stroke="currentColor" strokeWidth="0.8" fill="none" />
        <path d="M24 16 L26 22 L33 22 L27 26 L29 33 L24 29 L19 33 L21 26 L15 22 L22 22 Z"
          fill="currentColor" opacity="0.15" />
      </svg>
    ),
    title: 'Tasteless. Odorless.',
    description:
      'Pure water has no taste and no smell. Our ice preserves the bouquet of every pour — no chlorine, no minerals, no interference.',
  },
]

export default function Purity() {
  const ref = useReveal(0.1)

  return (
    <section id="purity" className="purity" ref={ref}>
      <div className="purity__top">
        <div className="container">
          <div className="purity__header reveal">
            <span className="section-label">Why It Matters</span>
            <h2 className="purity__title">
              The Science
              <br />
              of <em>Clear.</em>
            </h2>
          </div>

          <p className="purity__lead reveal reveal-delay-1">
            Clarity is not merely visual. It is a direct indicator of purity, density,
            and craftsmanship. Every dimension of NanūIce is engineered with the
            single purpose of serving the liquid it touches.
          </p>
        </div>
      </div>

      <div className="purity__pillars">
        <div className="container">
          <div className="purity__pillars-grid">
            {pillars.map((pillar, i) => (
              <div key={pillar.title} className={`purity__pillar reveal reveal-delay-${i + 1}`}>
                <div className="purity__pillar-icon">
                  {pillar.icon}
                </div>
                <h3 className="purity__pillar-title">{pillar.title}</h3>
                <p className="purity__pillar-desc">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison bar */}
      <div className="container">
        <div className="purity__comparison reveal">
          <div className="purity__comparison-label">
            <span className="section-label">Clarity Comparison</span>
          </div>
          <div className="purity__bars">
            <div className="purity__bar-row">
              <span className="purity__bar-name">Standard Commercial Ice</span>
              <div className="purity__bar-track">
                <div className="purity__bar purity__bar--low" style={{ '--w': '28%' }} />
              </div>
              <span className="purity__bar-val">28%</span>
            </div>
            <div className="purity__bar-row">
              <span className="purity__bar-name">Restaurant Grade Ice</span>
              <div className="purity__bar-track">
                <div className="purity__bar purity__bar--mid" style={{ '--w': '60%' }} />
              </div>
              <span className="purity__bar-val">60%</span>
            </div>
            <div className="purity__bar-row">
              <span className="purity__bar-name">NanūIce</span>
              <div className="purity__bar-track">
                <div className="purity__bar purity__bar--high" style={{ '--w': '99.9%' }} />
              </div>
              <span className="purity__bar-val">99.9%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
