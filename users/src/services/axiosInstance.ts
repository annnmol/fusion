import axios, { type InternalAxiosRequestConfig } from 'axios'
import { useSharedStore } from '../store/useSharedStore'

const serverBaseURL: string = import.meta.env.VITE_SERVER_BASE_URL

function getSessionToken() {
  return useSharedStore.getState().sharedStore?.getState().accessToken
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

export const baseAxios = axios.create({
  baseURL: serverBaseURL,
  headers: { Accept: 'application/json' },
})

baseAxios.interceptors.request.use(addLoginHeaders)
