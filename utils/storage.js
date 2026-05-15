const storage = {
  set(key, value) {
    try {
      uni.setStorageSync(key, value)
      return true
    } catch (e) {
      console.error('存储失败', e)
      return false
    }
  },

  get(key) {
    try {
      return uni.getStorageSync(key)
    } catch (e) {
      console.error('获取存储失败', e)
      return null
    }
  },

  remove(key) {
    try {
      uni.removeStorageSync(key)
      return true
    } catch (e) {
      console.error('删除存储失败', e)
      return false
    }
  },

  clear() {
    try {
      uni.clearStorageSync()
      return true
    } catch (e) {
      console.error('清空存储失败', e)
      return false
    }
  }
}

export default storage
