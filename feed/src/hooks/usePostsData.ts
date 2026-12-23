import { useEffect, useState } from 'react'
import { getPosts, type Post } from '../services/dummyService'

export function usePostsData() {
  const [posts, setPosts] = useState<Post[] | null>(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getPosts(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setPosts(data)
      })
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })

    return () => controller.abort()
  }, [])

  return { posts, hasError, isLoading: posts === null && !hasError }
}
