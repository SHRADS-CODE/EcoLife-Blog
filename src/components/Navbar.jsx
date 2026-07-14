import { useState, useEffect } from 'react'

// The nav links - each "to" must match a section's id in blogs.js
const NAV_LINKS = [
  { label: 'Climate', to: 'climate' },
  { label: 'Recycling', to: 'recycling' },
  { label: 'Sustainable Living', to: 'sustainable-living' },
  { label: 'Gardening', to: 'gardening' },
  { label: 'Wildlife', to: 'wildlife' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false) // for mobile menu
  const [scrolled, setScrolled] = useState(false)

  // Add a subtle shadow to the navbar once the user scrolls down a bit
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false) // close mobile menu after clicking
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => scrollToSection('home')}>
          🌿 <span>EcoLife</span>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>

        <ul className={`navbar-links ${isOpen ? 'navbar-links-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <button
                className="navbar-link-btn"
                onClick={() => scrollToSection(link.to)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
