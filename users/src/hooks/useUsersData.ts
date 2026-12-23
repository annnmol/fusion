import { useEffect, useState } from 'react'
import { getUsers, type DirectoryUser } from '../services/dummyService'

export function useUsersData() {
  const [users, setUsers] = useState<DirectoryUser[] | null>(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getUsers(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setUsers(data)
      })
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })

    return () => controller.abort()
  }, [])

  return { users, hasError, isLoading: users === null && !hasError }
}
