import Loader from './Loader'
import { useQuotesData } from '../hooks/useQuotesData'

export default function Quotes() {
  const { quotes, hasError, isLoading } = useQuotesData()

  return (
    <section className="quotes" aria-labelledby="quotes-heading">
      <h2 id="quotes-heading">Quotes</h2>
      {isLoading && <Loader label="Loading quotes…" />}
      {hasError && <p role="alert">Could not load quotes. Please try again later.</p>}
      {quotes?.length === 0 && <p>No quotes available.</p>}
      {quotes && quotes.length > 0 && (
        <ul className="quote-list">
          {quotes.map(({ id, quote, author }) => (
            <li key={id}>
              <figure>
                <blockquote>{quote}</blockquote>
                <figcaption>{author}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
