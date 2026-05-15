import { request } from '@/utils'

export const getBanner = () => {
  return request.get('/api/banner')
}

export const getNotice = () => {
  return request.get('/api/notice')
}

export const getList = (data) => {
  return request.get('/api/list', data)
}

export const getCategory = () => {
  return request.get('/api/category')
}

export const getGoodsList = (data) => {
  return request.get('/api/goods', data)
}

export const getGoodsDetail = (id) => {
  return request.get(`/api/goods/${id}`)
}
