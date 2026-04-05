import { useReveal } from '../hooks/useReveal'
import './Craft.css'

const steps = [
  {
    number: '01',
    title: 'Source',
    description:
      'We begin with water purified through a multi-stage reverse osmosis and UV sterilization process, removing all dissolved minerals and contaminants.',
  },
  {
    number: '02',
    title: 'Direct Freeze',
    description:
      'Using proprietary directional freezing technology, water freezes from the bottom up — pushing all air and impurities away, never trapping them.',
  },
  {
    number: '03',
    title: 'Cut & Form',
    description:
      'Each block is hand-inspected, then precision-cut using Japanese band saws and diamond blades to achieve exact dimensions and perfect facets.',
  },
  {
    number: '04',
    title: 'Polish',
    description:
      'Final pieces undergo a micro-polishing stage to remove any surface stress, leaving each cube and sphere optically flawless.',
  },
]

export default function Craft() {
  const ref = useReveal(0.1)

  return (
    <section id="craft" className="craft" ref={ref}>
      <div className="container">
        <div className="craft__layout">
          {/* Left column */}
          <div className="craft__left">
            <div className="reveal">
              <span className="section-label">The Process</span>
            </div>
            <h2 className="craft__title reveal reveal-delay-1">
              Frozen
              <br />
              with
              <br />
              <em>Purpose.</em>
            </h2>
            <p className="craft__body reveal reveal-delay-2">
              Most commercial ice traps thousands of microscopic air bubbles during freezing,
              creating that cloudy, white appearance. NanūIce is different — by controlling
              the direction, speed, and purity of the freeze, we achieve a clarity that must
              be seen to be believed.
            </p>

            <div className="craft__badge reveal reveal-delay-3">
              <div className="craft__badge-inner">
                <span className="craft__badge-num">4</span>
                <span className="craft__badge-text">Stage<br />Process</span>
              </div>
              <div className="craft__badge-ring" />
            </div>
          </div>

          {/* Right column — Steps */}
          <div className="craft__steps">
            {steps.map((step, i) => (
              <div key={step.number} className={`craft__step reveal reveal-delay-${i + 1}`}>
                <div className="craft__step-number">{step.number}</div>
                <div className="craft__step-content">
                  <h3 className="craft__step-title">{step.title}</h3>
                  <p className="craft__step-desc">{step.description}</p>
                </div>
                {i < steps.length - 1 && <div className="craft__step-connector" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="craft__bg-text" aria-hidden="true">PURE</div>
    </section>
  )
}
