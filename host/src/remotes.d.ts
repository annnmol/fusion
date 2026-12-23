declare module 'feed/feed' {
  import type { ComponentType } from 'react'

  const Feed: ComponentType<{ user?: { email: string } | null }>
  export default Feed
}

declare module 'users/users' {
  import type { ComponentType } from 'react'

  const Users: ComponentType<{ user?: { email: string } | null }>
  export default Users
}
