import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import BlogSection from './components/BlogSection.jsx'
import Footer from './components/Footer.jsx'
import blogs from './data/blogs.js'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />

      <main>
        {blogs.map((blog, index) => (
          // Alternate image/text layout left-right for visual variety
          <BlogSection key={blog.slug} blog={blog} reversed={index % 2 === 1} />
        ))}
      </main>

      <Footer />
    </div>
  )
}

export default App
