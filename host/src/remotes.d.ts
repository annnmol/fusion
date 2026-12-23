declare module 'feed/feed' {
  import type { ComponentType } from 'react'

  const Feed: ComponentType<{
    sharedStore?: typeof import('./store/sharedSlice').sharedStore
  }>
  export default Feed
}

declare module 'users/users' {
  import type { ComponentType } from 'react'

  const Users: ComponentType<{
    sharedStore?: typeof import('./store/sharedSlice').sharedStore
  }>
  export default Users
}
