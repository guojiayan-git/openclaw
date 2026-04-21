// 模拟用户数据库，使用localStorage持久化存储

// 获取所有用户
const getUsers = () => {
  const users = localStorage.getItem('users')
  return users ? JSON.parse(users) : []
}

// 保存用户列表
const saveUsers = (users) => {
  localStorage.setItem('users', JSON.stringify(users))
}

// 根据用户名查找用户
const findUserByUsername = (username) => {
  const users = getUsers()
  return users.find(user => user.username === username)
}

// 注册新用户
const registerUser = (userData) => {
  const users = getUsers()
  // 检查用户名是否已存在
  if (findUserByUsername(userData.username)) {
    return { success: false, message: '用户名已存在' }
  }
  // 添加新用户
  users.push({
    ...userData,
    createdAt: new Date().toISOString()
  })
  saveUsers(users)
  return { success: true, message: '注册成功' }
}

// 用户登录验证
const loginUser = (username, password) => {
  const user = findUserByUsername(username)
  if (!user) {
    return { success: false, message: '用户名不存在' }
  }
  if (user.password !== password) {
    return { success: false, message: '密码错误' }
  }
  return { success: true, message: '登录成功', user }
}

// 更新用户信息
const updateUser = (username, userData) => {
  const users = getUsers()
  const index = users.findIndex(user => user.username === username)
  if (index === -1) {
    return { success: false, message: '用户不存在' }
  }
  users[index] = {
    ...users[index],
    ...userData,
    updatedAt: new Date().toISOString()
  }
  saveUsers(users)
  return { success: true, message: '更新成功' }
}

export default {
  getUsers,
  findUserByUsername,
  registerUser,
  loginUser,
  updateUser
}