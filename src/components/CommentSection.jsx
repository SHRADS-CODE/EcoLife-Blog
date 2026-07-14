import { useState, useEffect } from 'react'
import { fetchComments, addComment } from '../api/api.js'

// Reusable comment box - used once inside every BlogSection.
function CommentSection({ sectionSlug }) {
  const [comments, setComments] = useState([])
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const loadComments = () => {
    setLoading(true)
    fetchComments(sectionSlug)
      .then((data) => setComments(data))
      .catch(() => {
        // Backend not reachable - just show an empty list
        setComments([])
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadComments()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionSlug])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !text.trim()) {
      setError('Please fill in both your name and a comment.')
      return
    }

    setSubmitting(true)
    try {
      const newComment = await addComment(sectionSlug, name.trim(), text.trim())
      // Add the new comment to the top of the list right away
      setComments((prev) => [newComment, ...prev])
      setName('')
      setText('')
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="comment-section">
      <h3>💬 Comments</h3>

      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
        />
        <textarea
          placeholder="Share your thoughts..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
        />
        {error && <p className="comment-error">{error}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? 'Posting...' : 'Post Comment'}
        </button>
      </form>

      <div className="comment-list">
        {loading && <p className="comment-empty">Loading comments...</p>}

        {!loading && comments.length === 0 && (
          <p className="comment-empty">Be the first to comment!</p>
        )}

        {!loading &&
          comments.map((c) => (
            <div className="comment-item" key={c.id}>
              <div className="comment-avatar">
                {c.author_name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="comment-author">
                  {c.author_name}{' '}
                  <span className="comment-date">{c.created_at}</span>
                </p>
                <p className="comment-text">{c.comment_text}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}

export default CommentSection
