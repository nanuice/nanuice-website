import { useReveal } from '../hooks/useReveal'
import './Gallery.css'

// Placeholder gallery using CSS-generated ice scenes
// Replace with real photography when available
const galleryItems = [
  { id: 1, size: 'large', label: 'The Sphere — Single Malt', aspect: '4/3' },
  { id: 2, size: 'tall', label: 'The Cube — Aged Bourbon', aspect: '3/4' },
  { id: 3, size: 'small', label: 'Detail — Crystal Facets', aspect: '1/1' },
  { id: 4, size: 'small', label: 'Pair — Whisky Collection', aspect: '1/1' },
  { id: 5, size: 'wide', label: 'The Craft — Precision Cut', aspect: '16/9' },
  { id: 6, size: 'medium', label: 'Atmosphere — Fine Dining', aspect: '4/3' },
]

function GalleryCard({ item, delay }) {
  const hues = [200, 205, 195, 210, 198, 202]
  const hue = hues[item.id % hues.length]

  return (
    <div className={`gallery__card gallery__card--${item.size} reveal reveal-delay-${delay}`}>
      <div className="gallery__card-img" style={{ '--hue': hue }}>
        {/* Crystal ice SVG composition for each card */}
        <svg className="gallery__ice-art" viewBox="0 0 400 300" fill="none" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id={`gg${item.id}`} cx="45%" cy="35%">
              <stop offset="0%" stopColor="white" stopOpacity="0.5" />
              <stop offset="50%" stopColor={`hsl(${hue}, 70%, 80%)`} stopOpacity="0.25" />
              <stop offset="100%" stopColor={`hsl(${hue}, 60%, 50%)`} stopOpacity="0.1" />
            </radialGradient>
            <filter id={`blur${item.id}`}>
              <feGaussianBlur stdDeviation="12" />
            </filter>
          </defs>

          {/* Ambient light */}
          <ellipse cx="200" cy="150" rx="180" ry="140" fill={`hsl(${hue}, 60%, 70%)`} opacity="0.06" filter={`url(#blur${item.id})`} />

          {/* Main ice form */}
          {item.size === 'tall' || item.id % 2 === 0 ? (
            // Sphere composition
            <circle cx="200" cy="150" r="90" fill={`url(#gg${item.id})`} />
          ) : (
            // Cube composition
            <g transform="translate(200, 150)">
              <path d="M0 -70 L70 -35 L70 35 L0 70 L-70 35 L-70 -35 Z" fill={`url(#gg${item.id})`} />
              <path d="M0 -70 L70 -35 L0 0 L-70 -35 Z" fill="white" opacity="0.12" />
            </g>
          )}

          {/* Highlight */}
          <ellipse
            cx={item.id % 2 === 0 ? 165 : 175}
            cy={item.id % 2 === 0 ? 115 : 120}
            rx="25"
            ry="14"
            fill="white"
            opacity="0.35"
            transform={`rotate(-20 ${item.id % 2 === 0 ? 165 : 175} ${item.id % 2 === 0 ? 115 : 120})`}
          />

          {/* Ambient sparkles */}
          <circle cx="120" cy="80" r="1.5" fill="white" opacity="0.5" />
          <circle cx="290" cy="100" r="1" fill="white" opacity="0.4" />
          <circle cx="150" cy="230" r="1.5" fill="white" opacity="0.3" />
          <circle cx="310" cy="220" r="1" fill="white" opacity="0.35" />
        </svg>

        <div className="gallery__card-overlay" />
      </div>
      <div className="gallery__card-caption">
        <span>{item.label}</span>
      </div>
    </div>
  )
}

export default function Gallery() {
  const ref = useReveal(0.08)

  return (
    <section id="gallery" className="gallery" ref={ref}>
      <div className="container">
        <div className="gallery__header reveal">
          <span className="section-label">Gallery</span>
          <h2 className="gallery__title">
            Seen to be
            <br />
            <em>Believed.</em>
          </h2>
        </div>
      </div>

      <div className="gallery__grid">
        {galleryItems.map((item, i) => (
          <GalleryCard key={item.id} item={item} delay={Math.min(i + 1, 5)} />
        ))}
      </div>

      <div className="container">
        <div className="gallery__note reveal">
          <p>
            Photography sessions available upon request.
            <a href="#contact"> Contact us →</a>
          </p>
        </div>
      </div>
    </section>
  )
}
