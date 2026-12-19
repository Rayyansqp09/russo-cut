import { Link } from '@tanstack/react-router'

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Petition', href: '/#petition' },
  { label: 'News & Updates', href: '/news' },
  { label: 'About the Project', href: '/about' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-mark">R</span>
              <span className="brand-text">
                <strong>THE RUSSO CUT</strong>
                <small>DOOMSDAY PROJECT</small>
              </span>
            </Link>

            <p>
              The story isn't over. We want the complete cut.
              Join the movement and stand behind the complete
              creative vision.
            </p>

            <span className="footer-tagline">
              RELEASE THE RUSSO CUT.
            </span>
          </div>

          <div className="footer-navigation">
            <h3>EXPLORE</h3>

            <nav>
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-social">
            <h3>JOIN THE MOVEMENT</h3>

            <p>
              Share the campaign and help the message reach
              more fans around the world.
            </p>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>

            <a
              href="https://x.com/"
              target="_blank"
              rel="noreferrer"
            >
              X / Twitter ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} The Russo Cut Project.
            
          </p>

          <p className="footer-disclaimer">
            This is an unofficial, fan-made project. It is not
            affiliated with, endorsed by, or associated with
            Marvel Studios, Disney, the Russo brothers, or any
            related rights holders. All trademarks belong to
            their respective owners.
          </p>
        </div>
      </div>
    </footer>
  )
}