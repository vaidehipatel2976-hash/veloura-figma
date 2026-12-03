import axios from 'axios'
import { API_BASE_URL } from './endpoints'
export const apiClient = axios.create({ baseURL: API_BASE_URL, timeout: 8000 })
export const mockDelay = <T,>(data: T, ms = 180) => new Promise<T>(resolve => window.setTimeout(() => resolve(data), ms))
