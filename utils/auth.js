import storage from './storage'
import config from './config'

const auth = {
  setToken(token) {
    return storage.set(config.tokenKey, token)
  },

  getToken() {
    return storage.get(config.tokenKey)
  },

  removeToken() {
    return storage.remove(config.tokenKey)
  },

  setUserInfo(userInfo) {
    return storage.set(config.userInfoKey, userInfo)
  },

  getUserInfo() {
    return storage.get(config.userInfoKey)
  },

  removeUserInfo() {
    return storage.remove(config.userInfoKey)
  },

  isLogin() {
    const token = this.getToken()
    return !!token
  },

  logout() {
    this.removeToken()
    this.removeUserInfo()
  }
}

export default auth
