import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'https://prediction-api-jdkd.onrender.com'

const client = axios.create({ baseURL: BASE_URL })

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default client
