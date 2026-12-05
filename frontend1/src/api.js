const API_BASE_URL = (process.env.REACT_APP_API_URL || '').replace(/\/$/, '')

export const workoutsUrl = (id = '') => `${API_BASE_URL}/api/workouts${id ? `/${id}` : ''}`

export const readApiResponse = async (response) => {
  const contentType = response.headers.get('content-type') || ''

  if (contentType.includes('application/json')) {
    return response.json()
  }

  const body = await response.text()
  if (!response.ok) {
    throw new Error(body || `Request failed with status ${response.status}`)
  }

  throw new Error('The server returned an unexpected response instead of JSON.')
}
