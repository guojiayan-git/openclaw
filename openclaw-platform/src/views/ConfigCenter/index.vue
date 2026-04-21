<template>
  <div class="config-center">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>模型引擎集成管理</span>
          <el-button type="primary" size="small" @click="openModelDialog">
          <el-icon><Plus /></el-icon>
          添加模型
          </el-button>
        </div>
      </template>

      <el-row :gutter="20">
        <el-col :span="8" v-for="model in models" :key="model.id">
          <el-card class="model-card" shadow="hover">
            <div class="model-header">
              <div class="model-name">{{ model.name }}</div>
              <el-tag :type="model.status === 'online' ? 'success' : 'danger'" size="small">
                {{ model.status === 'online' ? '在线' : '离线' }}
              </el-tag>
            </div>
            <div class="model-info">
              <div class="info-item">
                <span class="label">类型：</span>
                <span>{{ model.type }}</span>
              </div>
              <div class="info-item">
                <span class="label">API Key：</span>
                <span>{{ model.apiKey }}</span>
              </div>
            </div>
            <div class="model-actions">
              <el-button link type="primary" size="small" @click="handleEditModel(model)">配置</el-button>
              <el-button link type="danger" size="small" @click="handleDeleteModel(model)">删除</el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-card>

    <el-dialog v-model="modelDialogVisible" :title="isEditModel ? '配置模型' : '添加模型'" width="500px">
      <el-form :model="modelForm" label-width="100px">
        <el-form-item label="模型名称">
          <el-input v-model="modelForm.name" placeholder="请输入模型名称" />
        </el-form-item>
        <el-form-item label="模型类型">
          <el-select v-model="modelForm.type" placeholder="请选择类型" style="width: 100%">
            <el-option label="LLM" value="LLM" />
            <el-option label="STT" value="STT" />
            <el-option label="图片识别" value="图片识别" />
          </el-select>
        </el-form-item>
        <el-form-item label="提供商">
          <el-input v-model="modelForm.provider" placeholder="请输入提供商" />
        </el-form-item>
        <el-form-item label="API Key">
          <el-input v-model="modelForm.apiKey" type="password" placeholder="请输入API Key" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="modelDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveModel">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { mockModels } from '@/mock'

const models = ref([...mockModels])
const modelDialogVisible = ref(false)
const isEditModel = ref(false)
const currentModelId = ref(null)

const modelForm = reactive({
  name: '',
  type: '',
  provider: '',
  apiKey: ''
})

const openModelDialog = () => {
  isEditModel.value = false
  currentModelId.value = null
  modelForm.name = ''
  modelForm.type = ''
  modelForm.provider = ''
  modelForm.apiKey = ''
  modelDialogVisible.value = true
}

const handleEditModel = (model) => {
  isEditModel.value = true
  currentModelId.value = model.id
  modelForm.name = model.name
  modelForm.type = model.type
  modelForm.provider = model.provider
  modelForm.apiKey = ''
  modelDialogVisible.value = true
}

const saveModel = () => {
  if (!modelForm.name || !modelForm.type) {
    ElMessage.warning('请填写完整信息')
    return
  }

  if (isEditModel.value) {
    const index = models.value.findIndex(m => m.id === currentModelId.value)
    if (index !== -1) {
      models.value[index] = {
        ...models.value[index],
        name: modelForm.name,
        type: modelForm.type,
        provider: modelForm.provider
      }
    }
    ElMessage.success('模型配置更新成功')
  } else {
    models.value.push({
      id: Date.now(),
      ...modelForm,
      status: 'online',
      tokensUsed: 0,
      balance: 1000.00
    })
    ElMessage.success('模型添加成功')
  }
  modelDialogVisible.value = false
}

const handleDeleteModel = (model) => {
  ElMessageBox.confirm('确定要删除此模型吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = models.value.findIndex(m => m.id === model.id)
    if (index !== -1) {
      models.value.splice(index, 1)
    }
    ElMessage.success('模型已删除')
  })
}
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.model-card {
  margin-bottom: 20px;
}

.model-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.model-name {
  font-size: 18px;
  font-weight: bold;
}

.model-info {
  margin-bottom: 16px;
}

.info-item {
  margin-bottom: 8px;
  color: #606266;
}

.info-item .label {
  color: #909399;
}

.balance {
  color: #67c23a;
  font-weight: bold;
}

.model-actions {
  display: flex;
  gap: 12px;
}
</style>
