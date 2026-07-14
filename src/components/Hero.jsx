function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header id="home" className="hero">
      {/* Simple floating leaf shapes for a nature-y animation */}
      <span className="leaf leaf-1">🍃</span>
      <span className="leaf leaf-2">🍃</span>
      <span className="leaf leaf-3">🍃</span>
      <span className="leaf leaf-4">🍃</span>

      <div className="hero-content">
        <h1>Welcome to EcoLife Blog 🌿</h1>
        <p>
          Simple, practical ideas for climate action, recycling, sustainable
          living, gardening, and wildlife protection.
        </p>
        <button className="hero-btn" onClick={() => scrollToSection('climate')}>
          Start Reading
        </button>
      </div>
    </header>
  )
}

export default Hero
