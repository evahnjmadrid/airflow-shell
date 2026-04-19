import axios from 'axios'
import { env } from '../config/env'
import { useAuthStore } from '../store/authStore'

const apiClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 10_000,
})

// Always attach the API key
apiClient.interceptors.request.use((config) => {
  config.headers['X-API-Key'] = env.apiKey
  return config
})

// Attach Bearer token when authenticated
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})

export default apiClient
