import { useReveal } from '../hooks/useReveal'
import './Statement.css'

export default function Statement() {
  const ref = useReveal(0.2)

  return (
    <section className="statement" ref={ref}>
      <div className="statement__inner container">
        <div className="statement__line reveal" />

        <blockquote className="statement__quote reveal reveal-delay-1">
          "The finest cocktail begins long before the shaker —
          it begins with water, frozen with intention."
        </blockquote>

        <div className="statement__attribution reveal reveal-delay-2">
          <span className="section-label">Our Philosophy</span>
        </div>

        <div className="statement__line reveal reveal-delay-3" />
      </div>
    </section>
  )
}
