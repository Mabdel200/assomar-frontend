import api from './client'

// Will POST to /api/contact once the Laravel backend is wired up
// (mail notification + storage in a `messages` table, for example).
export async function sendContactMessage(payload) {
  const { data } = await api.post('/contact', payload)
  return data
}
