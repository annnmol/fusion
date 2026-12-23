import axios from 'axios'

type SessionToken = string | null | undefined

interface AxiosInstanceOptions {
  interceptors?: boolean
  getSessionToken?: () => SessionToken | Promise<SessionToken>
}

export function createAxiosInstance(
  baseURL: string,
  { interceptors = true, getSessionToken }: AxiosInstanceOptions = {},
) {
  const instance = axios.create({
    baseURL,
    headers: { Accept: 'application/json' },
  })

  if (!interceptors) return instance

  if (getSessionToken) {
    instance.interceptors.request.use(async (config) => {
      const pageURL = typeof window === 'undefined' ? undefined : window.location.href
      const apiOrigin = new URL(baseURL, pageURL).origin
      const requestOrigin = new URL(instance.getUri(config), pageURL).origin

      if (requestOrigin !== apiOrigin) return config

      const token = await getSessionToken()
      if (token) {
        config.headers.set('Authorization', `Bearer ${token}`)
      } else {
        config.headers.delete('Authorization')
      }

      return config
    })
  }

  instance.interceptors.response.use(undefined, (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      console.warn('Unauthorized request. Please check your session.')
    }

    throw error
  })

  return instance
}

const serverBaseURL: string = import.meta.env.VITE_SERVER_BASE_URL ?? ''

export const baseAxios = createAxiosInstance(`${serverBaseURL.replace(/\/+$/, '')}/api/v1`)
