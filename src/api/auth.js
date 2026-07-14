import api from './client'

// Once the Laravel backend is connected (Sanctum), this will POST to
// /api/login and store the returned token. For now the Login page
// calls this function; wire it up to the real endpoint when ready.
export async function login(email, password) {
  const { data } = await api.post('/login', { email, password })
  if (data?.token) {
    localStorage.setItem('assomar_token', data.token)
  }
  return data
}

export function logout() {
  localStorage.removeItem('assomar_token')
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem('assomar_token'))
}
