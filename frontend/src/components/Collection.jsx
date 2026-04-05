import { useReveal } from '../hooks/useReveal'
import './Collection.css'

function IceCubeSVG() {
  return (
    <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="product-svg">
      <defs>
        <linearGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0F9FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#B8DDEF" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="cubeLeft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7BBDD8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#C8E6F5" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="cubeRight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C8E6F5" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#5BA8D4" stopOpacity="0.4" />
        </linearGradient>
        <filter id="cubeShadow">
          <feDropShadow dx="0" dy="20" stdDeviation="15" floodColor="rgba(200,230,245,0.15)" />
        </filter>
      </defs>

      <g filter="url(#cubeShadow)">
        {/* Top face */}
        <path d="M160 40 L260 100 L160 160 L60 100 Z" fill="url(#cubeTop)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />

        {/* Left face */}
        <path d="M60 100 L160 160 L160 240 L60 180 Z" fill="url(#cubeLeft)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />

        {/* Right face */}
        <path d="M260 100 L160 160 L160 240 L260 180 Z" fill="url(#cubeRight)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
      </g>

      {/* Top face highlight */}
      <path d="M160 40 L210 70 L160 100 L110 70 Z" fill="white" opacity="0.3" />

      {/* Internal edges */}
      <line x1="160" y1="160" x2="160" y2="240" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />

      {/* Sparkle */}
      <circle cx="185" cy="70" r="2" fill="white" opacity="0.8" />
      <circle cx="195" cy="65" r="1" fill="white" opacity="0.6" />
    </svg>
  )
}

function IceSphereSVG() {
  return (
    <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="product-svg">
      <defs>
        <radialGradient id="sphereMainCol" cx="38%" cy="32%">
          <stop offset="0%" stopColor="white" stopOpacity="0.65" />
          <stop offset="35%" stopColor="#C8E6F5" stopOpacity="0.45" />
          <stop offset="70%" stopColor="#7BC8F0" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#5BA8D4" stopOpacity="0.15" />
        </radialGradient>
        <radialGradient id="sphereAmbient" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#C8E6F5" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#C8E6F5" stopOpacity="0" />
        </radialGradient>
        <filter id="sphereDropShadow">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="rgba(200,230,245,0.18)" />
        </filter>
        <clipPath id="sphereCol">
          <circle cx="160" cy="130" r="110" />
        </clipPath>
      </defs>

      {/* Ambient glow */}
      <circle cx="160" cy="130" r="120" fill="url(#sphereAmbient)" />

      {/* Main sphere */}
      <circle cx="160" cy="130" r="110" fill="url(#sphereMainCol)" filter="url(#sphereDropShadow)" />

      {/* Internal structure */}
      <g clipPath="url(#sphereCol)" opacity="0.15">
        <circle cx="160" cy="130" r="55" stroke="white" strokeWidth="0.5" fill="none" />
        <circle cx="160" cy="130" r="85" stroke="white" strokeWidth="0.5" fill="none" />
        <line x1="160" y1="20" x2="160" y2="240" stroke="white" strokeWidth="0.5" />
        <line x1="50" y1="130" x2="270" y2="130" stroke="white" strokeWidth="0.5" />
        <line x1="82" y1="52" x2="238" y2="208" stroke="white" strokeWidth="0.3" />
        <line x1="238" y1="52" x2="82" y2="208" stroke="white" strokeWidth="0.3" />
      </g>

      {/* Primary highlight */}
      <ellipse cx="120" cy="90" rx="30" ry="18" fill="white" opacity="0.45" transform="rotate(-20 120 90)" />
      <ellipse cx="115" cy="86" rx="14" ry="8" fill="white" opacity="0.6" transform="rotate(-20 115 86)" />

      {/* Edge rim */}
      <circle cx="160" cy="130" r="110" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" fill="none" />

      {/* Shadow under sphere */}
      <ellipse cx="160" cy="252" rx="70" ry="12" fill="rgba(200,230,245,0.12)" />

      {/* Sparkle */}
      <circle cx="138" cy="78" r="2" fill="white" opacity="0.9" />
    </svg>
  )
}

const products = [
  {
    id: 'cube',
    name: 'The Cube',
    subtitle: 'Architectural Precision',
    description:
      'Each cube is cut to 5 × 5 cm — engineered for maximum density and contact surface. Less dilution, more expression.',
    specs: [
      { label: 'Dimensions', value: '5 × 5 × 5 cm' },
      { label: 'Clarity', value: 'Optical Grade' },
      { label: 'Melt Rate', value: '2× Slower' },
      { label: 'Purity', value: '> 99.9%' },
    ],
    SVG: IceCubeSVG,
  },
  {
    id: 'sphere',
    name: 'The Sphere',
    subtitle: 'Perfect Dilution Control',
    description:
      'A 6 cm sphere with the smallest surface-to-volume ratio of any ice form — the gold standard for single-malt whisky and fine spirits.',
    specs: [
      { label: 'Diameter', value: '6 cm' },
      { label: 'Clarity', value: 'Optical Grade' },
      { label: 'Melt Rate', value: '3× Slower' },
      { label: 'Purity', value: '> 99.9%' },
    ],
    SVG: IceSphereSVG,
  },
]

export default function Collection() {
  const ref = useReveal(0.1)

  return (
    <section id="collection" className="collection" ref={ref}>
      <div className="container">
        <div className="collection__header reveal">
          <span className="section-label">The Collection</span>
          <h2 className="collection__title">
            Two Forms.
            <br />
            <em>One Standard.</em>
          </h2>
          <p className="collection__intro">
            Whether for an intimate gathering or a landmark venue,
            NanūIce delivers ice that elevates every glass.
          </p>
        </div>

        <div className="collection__grid">
          {products.map((product, i) => (
            <div
              key={product.id}
              className={`collection__card reveal reveal-delay-${i + 1}`}
            >
              <div className="collection__card-visual">
                <product.SVG />
                <div className="collection__card-glow" />
              </div>

              <div className="collection__card-content">
                <p className="collection__card-subtitle">{product.subtitle}</p>
                <h3 className="collection__card-name">{product.name}</h3>
                <p className="collection__card-desc">{product.description}</p>

                <div className="collection__specs">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="collection__spec">
                      <span className="collection__spec-label">{spec.label}</span>
                      <span className="collection__spec-value">{spec.value}</span>
                    </div>
                  ))}
                </div>

                <a href="#contact" className="collection__card-cta">
                  Request Sample
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
