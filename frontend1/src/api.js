const API_BASE_URL = (process.env.REACT_APP_API_URL || '').replace(/\/$/, '')

export const workoutsUrl = (id = '') => `${API_BASE_URL}/api/workouts${id ? `/${id}` : ''}`
