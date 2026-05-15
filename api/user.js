import { request } from '@/utils'

export const login = (data) => {
  return request.post('/api/login', data)
}

export const getUserInfo = () => {
  return request.get('/api/user/info')
}

export const updateUserInfo = (data) => {
  return request.post('/api/user/update', data)
}
