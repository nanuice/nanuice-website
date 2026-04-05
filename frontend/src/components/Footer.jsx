import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark">N</span>
              <span className="footer__logo-text">Nanū<em>Ice</em></span>
            </div>
            <p className="footer__tagline">
              Luxury Clear Ice.<br />
              Riyadh, Saudi Arabia.
            </p>
          </div>

          <nav className="footer__nav">
            <div className="footer__nav-group">
              <span className="footer__nav-heading">Product</span>
              <ul>
                <li><a href="#collection">The Cube</a></li>
                <li><a href="#collection">The Sphere</a></li>
                <li><a href="#purity">Purity</a></li>
              </ul>
            </div>
            <div className="footer__nav-group">
              <span className="footer__nav-heading">Company</span>
              <ul>
                <li><a href="#craft">Our Craft</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer__nav-group">
              <span className="footer__nav-heading">Connect</span>
              <ul>
                <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href="mailto:hello@nanuice.sa">hello@nanuice.sa</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} NanūIce. All rights reserved.
          </p>
          <p className="footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
