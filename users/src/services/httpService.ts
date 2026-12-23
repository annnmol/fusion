import type { AxiosInstance, AxiosRequestConfig } from 'axios'

export interface HTTPFnParams {
  url: string
  method?: 'get' | 'post' | 'put' | 'patch' | 'delete'
  params?: Record<string, unknown>
  data?: unknown
  headers?: AxiosRequestConfig['headers']
  formData?: FormData
  signal?: AbortSignal
}

export function getHttpService(client: AxiosInstance) {
  async function request<T>(options: HTTPFnParams): Promise<T> {
    const { url, method = 'get', params, headers, data, formData, signal } = options
    const response = await client.request<T>({
      url,
      method,
      params,
      headers,
      withCredentials: true,
      data: data === undefined ? formData : data,
      signal,
    })

    return response.data
  }

  return {
    get: <T = unknown>(options: HTTPFnParams) => request<T>({ ...options, method: 'get' }),
    post: <T = unknown>(options: HTTPFnParams) => request<T>({ ...options, method: 'post' }),
    put: <T = unknown>(options: HTTPFnParams) => request<T>({ ...options, method: 'put' }),
    patch: <T = unknown>(options: HTTPFnParams) => request<T>({ ...options, method: 'patch' }),
    delete: <T = unknown>(options: HTTPFnParams) => request<T>({ ...options, method: 'delete' }),
    upload: <T = unknown>(options: HTTPFnParams) => request<T>({ ...options, method: 'post' }),
  }
}
