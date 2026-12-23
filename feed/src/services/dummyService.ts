import { baseAxios } from './axiosInstance'
import { getHttpService } from './httpService'

export interface Post {
  id: number
  title: string
  body: string
  tags: string[]
  reactions: { likes: number }
}

interface PostsResponse {
  posts: Post[]
}

const http = getHttpService(baseAxios)

export async function getPosts(signal: AbortSignal) {
  const params = { limit: '3' }
  const { posts } = await http.get<PostsResponse>({
    url: '/posts',
    params,
    signal,
  })

  return posts
}
