import { sendEvent } from '../events'
import { useConnectSharedStore } from '../hooks/useConnectSharedStore'
import { usePostsData } from '../hooks/usePostsData'
import type { Post } from '../services/dummyService'
import { useSharedState, type SharedStore } from '../store/useSharedStore'
import './feed.css'

function PostCard({ title, body, tags, reactions }: Post) {
  const previewLimit = 230
  const hasMore = body.length > previewLimit
  const excerpt = hasMore ? body.slice(0, previewLimit).replace(/\s+\S*$/, '') + '…' : body

  return (
    <li className="feed-card">
      <article>
        <h2>{title}</h2>
        <p className="feed-excerpt">{excerpt}</p>
        {hasMore && (
          <details className="feed-story">
            <summary>Read full post</summary>
            <p>{body}</p>
          </details>
        )}
        <footer>
          <ul className="feed-tags" aria-label="Tags">
            {tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <span>{reactions.likes} {reactions.likes === 1 ? 'like' : 'likes'}</span>
        </footer>
      </article>
    </li>
  )
}

interface FeedProps {
  sharedStore?: SharedStore
}

export default function FeedPage({ sharedStore }: FeedProps) {
  useConnectSharedStore(sharedStore)
  const email = useSharedState((state) => state.user?.email)
  const { posts, hasError, isLoading } = usePostsData()

  return (
    <section className="fusion-feed" aria-labelledby="feed-heading">
      <header className="feed-header">
        <div>
          <h1 id="feed-heading">Feed</h1>
          <p>Posts from DummyJSON.</p>
        </div>
        {sharedStore && (
          <button type="button" onClick={() => sendEvent('fusion:view-user')}>
            View Users <span aria-hidden="true">↗</span>
          </button>
        )}
      </header>
      {isLoading && <p className="feed-status" role="status">Loading posts…</p>}
      {hasError && (
        <div className="feed-status">
          <p role="alert">Could not load posts.</p>
        </div>
      )}
      {posts?.length === 0 && <p className="feed-status">No posts available.</p>}
      {posts && posts.length > 0 && (
        <ul className="feed-grid">
          {posts.map((post) => <PostCard key={post.id} {...post} />)}
        </ul>
      )}
      <details className="feed-runtime" open>
        <summary>Runtime details</summary>
        <dl>
          <dt>Module origin</dt>
          <dd>{new URL(import.meta.url).origin}</dd>
          {sharedStore && <><dt>Host origin</dt><dd>{window.location.origin}</dd></>}
          {email && <><dt>Signed in as</dt><dd>{email}</dd></>}
        </dl>
      </details>
    </section>
  )
}
