function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <p>🌍 EcoLife Blog &copy; {year} — Made with care for our planet.</p>
      <p className="footer-sub">
        Built with React, Flask &amp; MySQL — a learning project.
      </p>
    </footer>
  )
}

export default Footer
