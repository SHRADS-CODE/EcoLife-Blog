import { useState, useEffect } from 'react'
import CommentSection from './CommentSection.jsx'
import { fetchLikes, addLike } from '../api/api.js'

// This is a reusable component - App.jsx renders one <BlogSection />
// per blog entry from data/blogs.js, passing the blog as a prop.
function BlogSection({ blog, reversed }) {
  const [likeCount, setLikeCount] = useState(0)
  const [liked, setLiked] = useState(false)
  const [loadingLikes, setLoadingLikes] = useState(true)

  // Load the current like count from the Flask API when the section mounts
  useEffect(() => {
    let isMounted = true
    fetchLikes(blog.slug)
      .then((data) => {
        if (isMounted) setLikeCount(data.count)
      })
      .catch(() => {
        // Backend not running yet - fail quietly and just show 0
      })
      .finally(() => {
        if (isMounted) setLoadingLikes(false)
      })
    return () => {
      isMounted = false
    }
  }, [blog.slug])

  const handleLike = async () => {
    if (liked) return // simple guard so one visitor can't spam-click
    setLiked(true)
    setLikeCount((prev) => prev + 1) // optimistic update

    try {
      const data = await addLike(blog.slug)
      setLikeCount(data.count)
    } catch (err) {
      console.error('Could not save like:', err)
    }
  }

  return (
    <section id={blog.slug} className="blog-section">
      <div className={`blog-container ${reversed ? 'blog-reversed' : ''}`}>
        <div className="blog-image-wrapper">
          <img src={blog.image} alt={blog.title} className="blog-image" />
        </div>

        <div className="blog-text">
          <h2>{blog.title}</h2>
          <p className="blog-excerpt">{blog.excerpt}</p>
          <p className="blog-content">{blog.content}</p>

          <button
            className={`like-btn ${liked ? 'like-btn-active' : ''}`}
            onClick={handleLike}
          >
            {liked ? '💚' : '🤍'} {loadingLikes ? '...' : likeCount}{' '}
            {likeCount === 1 ? 'Like' : 'Likes'}
          </button>
        </div>
      </div>

      <CommentSection sectionSlug={blog.slug} />
    </section>
  )
}

export default BlogSection
