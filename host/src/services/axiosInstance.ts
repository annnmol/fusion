import axios, { type InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '../store/useAuthStore'

const serverBaseURL: string = import.meta.env.VITE_SERVER_BASE_URL || '/api/v1'

export function getSessionToken() {
  return useAuthStore.getState().session?.accessToken
}

function addLoginHeaders(config: InternalAxiosRequestConfig) {
  const token = getSessionToken()
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  } else {
    config.headers.delete('Authorization')
  }

  return config
}

export function createAxiosInstance(baseURL: string, interceptors = true) {
  const instance = axios.create({
    baseURL,
    headers: { Accept: 'application/json' },
  })

  if (!interceptors) return instance

  instance.interceptors.request.use(addLoginHeaders)
  instance.interceptors.response.use(undefined, (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const { session, clearSession } = useAuthStore.getState()
      if (session) clearSession()
    }

    throw error
  })

  return instance
}

export const baseAxios = createAxiosInstance(serverBaseURL)
