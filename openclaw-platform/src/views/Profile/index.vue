<template>
  <div class="profile-container">
    <el-card class="profile-card">
      <template #header>
        <div class="card-header">
          <span>个人信息设置</span>
        </div>
      </template>
      <el-form :model="userInfo" :rules="rules" ref="profileFormRef" label-width="100px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="userInfo.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="userInfo.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="userInfo.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="头像">
          <el-upload
            class="avatar-uploader"
            action="#"
            :show-file-list="false"
            :on-change="handleAvatarChange"
            :auto-upload="false"
          >
            <img v-if="userInfo.avatar" :src="userInfo.avatar" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave" :loading="loading">保存修改</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import store from '@/store/index.js'
import userDB from '@/mock/users.js'

const profileFormRef = ref(null)
const loading = ref(false)

const userInfo = reactive({
  username: '',
  email: '',
  phone: '',
  avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度3-20位', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ]
}

onMounted(() => {
  // 从localStorage获取用户信息
  const storedUserInfo = localStorage.getItem('userInfo')
  if (storedUserInfo) {
    const parsedUserInfo = JSON.parse(storedUserInfo)
    userInfo.username = parsedUserInfo.username || ''
    userInfo.email = parsedUserInfo.email || ''
    userInfo.phone = parsedUserInfo.phone || ''
    userInfo.avatar = parsedUserInfo.avatar || userInfo.avatar
  }
})

const handleAvatarChange = (file) => {
  // 模拟头像上传
  const reader = new FileReader()
  reader.onload = (e) => {
    userInfo.avatar = e.target.result
  }
  reader.readAsDataURL(file.raw)
}

const handleSave = async () => {
  try {
    await profileFormRef.value.validate()
    loading.value = true
    // 模拟保存请求
    setTimeout(() => {
      // 更新模拟用户数据库中的用户信息
      const result = userDB.updateUser(userInfo.username, {
        email: userInfo.email,
        phone: userInfo.phone,
        avatar: userInfo.avatar
      })
      
      if (result.success) {
        // 更新localStorage中的用户信息
        const storedUserInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
        const updatedUserInfo = {
          ...storedUserInfo,
          ...userInfo
        }
        localStorage.setItem('userInfo', JSON.stringify(updatedUserInfo))
        // 更新store中的用户信息
        store.updateUserInfo(updatedUserInfo)
        ElMessage.success('保存成功')
      } else {
        ElMessage.error(result.message)
      }
      loading.value = false
    }, 1000)
  } catch (error) {
    // 验证失败，不设置loading状态
    console.log('表单验证失败:', error)
  }
}
</script>

<style scoped>
.profile-container {
  padding: 20px;
}

.profile-card {
  max-width: 600px;
  margin: 0 auto;
}

.card-header {
  font-size: 16px;
  font-weight: bold;
}

.avatar-uploader {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
}

.avatar-uploader:hover {
  border-color: #1890ff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #999;
  width: 128px;
  height: 128px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar {
  width: 128px;
  height: 128px;
  display: block;
}
</style>