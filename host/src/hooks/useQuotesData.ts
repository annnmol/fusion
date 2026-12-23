import { useEffect, useState } from 'react'
import { dummyService, type Quote } from '../services/dummyService'

export function useQuotesData() {
  const [quotes, setQuotes] = useState<Quote[] | null>(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    dummyService.getQuotes(3, controller.signal)
      .then((quotes) => {
        if (!controller.signal.aborted) setQuotes(quotes)
      })
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })

    return () => controller.abort()
  }, [])

  return { quotes, hasError, isLoading: quotes === null && !hasError }
}
