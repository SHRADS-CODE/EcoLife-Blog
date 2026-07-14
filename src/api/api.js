// api.js
// -------
// One place that knows how to talk to the Flask backend.
// Every component imports functions from here instead of calling
// fetch() directly - keeps things tidy and beginner-friendly.

const BASE_URL = 'http://127.0.0.1:5000/api'

export async function fetchLikes(sectionSlug) {
  const res = await fetch(`${BASE_URL}/likes/${sectionSlug}`)
  if (!res.ok) throw new Error('Failed to fetch likes')
  return res.json() // { section, count }
}

export async function addLike(sectionSlug) {
  const res = await fetch(`${BASE_URL}/likes/${sectionSlug}`, {
    method: 'POST',
  })
  if (!res.ok) throw new Error('Failed to add like')
  return res.json() // { section, count }
}

export async function fetchComments(sectionSlug) {
  const res = await fetch(`${BASE_URL}/comments/${sectionSlug}`)
  if (!res.ok) throw new Error('Failed to fetch comments')
  return res.json() // array of comments
}

export async function addComment(sectionSlug, authorName, commentText) {
  const res = await fetch(`${BASE_URL}/comments/${sectionSlug}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      author_name: authorName,
      comment_text: commentText,
    }),
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || 'Failed to add comment')
  }
  return res.json() // the newly created comment
}
