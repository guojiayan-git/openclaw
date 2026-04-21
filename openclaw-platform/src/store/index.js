import { ref, reactive, computed } from 'vue'

// 创建用户状态管理
const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || 'null'))

// 计算属性：是否登录
const isLoggedIn = computed(() => !!userInfo.value)

// 登录函数
const login = (userData) => {
  userInfo.value = userData
  localStorage.setItem('userInfo', JSON.stringify(userData))
}

// 退出登录函数
const logout = () => {
  userInfo.value = null
  localStorage.removeItem('userInfo')
}

// 更新用户信息
const updateUserInfo = (newInfo) => {
  if (userInfo.value) {
    userInfo.value = { ...userInfo.value, ...newInfo }
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
  }
}

export default {
  userInfo,
  isLoggedIn,
  login,
  logout,
  updateUserInfo
}