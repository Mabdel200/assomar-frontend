import axios from 'axios'

// Base URL of the Laravel backend. Configure it in a .env file:
//   VITE_API_URL=https://api.assomarbusiness.com/api
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// Attach the Sanctum/JWT token automatically once the admin panel is live.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('assomar_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Central place to react to auth errors (expired token, etc.)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('assomar_token')
    }
    return Promise.reject(error)
  }
)

export default api
