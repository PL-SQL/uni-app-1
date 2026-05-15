import config from './config'
import auth from './auth'

let loadingCount = 0

const showLoading = () => {
  if (loadingCount === 0) {
    uni.showLoading({
      title: '加载中...',
      mask: true
    })
  }
  loadingCount++
}

const hideLoading = () => {
  loadingCount--
  if (loadingCount <= 0) {
    loadingCount = 0
    uni.hideLoading()
  }
}

const request = (options) => {
  const { url, method = 'GET', data = {}, loading = true, header = {} } = options

  return new Promise((resolve, reject) => {
    if (loading) {
      showLoading()
    }

    const token = auth.getToken()
    const requestHeader = {
      'Content-Type': 'application/json',
      ...header
    }
    if (token) {
      requestHeader['Authorization'] = `Bearer ${token}`
    }

    uni.request({
      url: config.baseUrl + url,
      method,
      data,
      header: requestHeader,
      timeout: config.timeout,
      success: (res) => {
        if (loading) {
          hideLoading()
        }

        const { statusCode, data: responseData } = res

        if (statusCode === 200) {
          if (responseData.code === 200 || responseData.code === 0) {
            resolve(responseData)
          } else if (responseData.code === 401) {
            auth.logout()
            uni.showToast({
              title: '登录已过期，请重新登录',
              icon: 'none'
            })
            setTimeout(() => {
              uni.redirectTo({
                url: '/pages/mine/mine'
              })
            }, 1500)
            reject(responseData)
          } else {
            uni.showToast({
              title: responseData.message || '请求失败',
              icon: 'none'
            })
            reject(responseData)
          }
        } else {
          uni.showToast({
            title: '网络错误',
            icon: 'none'
          })
          reject(res)
        }
      },
      fail: (err) => {
        if (loading) {
          hideLoading()
        }
        uni.showToast({
          title: '网络连接失败',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}

export default {
  get(url, data, options = {}) {
    return request({ url, method: 'GET', data, ...options })
  },
  post(url, data, options = {}) {
    return request({ url, method: 'POST', data, ...options })
  },
  put(url, data, options = {}) {
    return request({ url, method: 'PUT', data, ...options })
  },
  delete(url, data, options = {}) {
    return request({ url, method: 'DELETE', data, ...options })
  }
}
