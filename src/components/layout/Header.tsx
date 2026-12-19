
import { useState } from 'react'
import { Link } from '@tanstack/react-router'

type HeaderProps = {
  onOpenPetition?: () => void
}

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'News & Updates', to: '/news' },
  { label: 'About', to: '/about' },
]

export default function Header({ onOpenPetition }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  function handlePetitionClick() {
    closeMenu()
    if (onOpenPetition) {
      onOpenPetition()
    } else {
      window.location.assign('/#sign')
    }
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          <span className="brand-mark">R</span>

          <span className="brand-text">
            <strong>THE RUSSO CUT</strong>
            <small>DOOMSDAY PROJECT</small>
          </span>
        </Link>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            className="btn btn-primary mobile-petition-btn"
            onClick={handlePetitionClick}
          >
            SIGN THE PETITION
          </button>
        </nav>

        <button
          type="button"
          className="btn btn-primary header-cta"
          onClick={handlePetitionClick}
        >
          SIGN THE PETITION
        </button>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label={
            menuOpen
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
