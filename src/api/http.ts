import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE || 'http://localhost:5174'

export const http = axios.create({
  baseURL,
  timeout: 8000
})

http.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.error ||
      err.message ||
      '网络错误，请稍后重试'
    return Promise.reject(new Error(message))
  }
)
