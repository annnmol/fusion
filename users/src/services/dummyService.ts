import { baseAxios } from './axiosInstance'
import { getHttpService } from './httpService'

export interface DirectoryUser {
  id: number
  firstName: string
  lastName: string
  email: string
  company: { title: string }
}

interface UsersResponse {
  users: DirectoryUser[]
}

const http = getHttpService(baseAxios)

export async function getUsers(signal: AbortSignal) {
  const params = { limit: '6', select: 'id,firstName,lastName,email,company' }
  const { users } = await http.get<UsersResponse>({
    url: '/users',
    params,
    signal,
  })

  return users
}
