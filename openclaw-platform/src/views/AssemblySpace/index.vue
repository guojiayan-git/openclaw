<template>
  <div class="assembly-space">
    <el-tabs v-model="activeTab">
      <el-tab-pane label="数源装配" name="datasource">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>数据源管理</span>
              <el-button type="primary" size="small" @click="handleAddDatasource">
              <el-icon><Plus /></el-icon>
              添加数据源
              </el-button>
            </div>
          </template>
          <el-table :data="dataSources" style="width: 100%">
            <el-table-column prop="name" label="数据源名称" width="180" />
            <el-table-column prop="type" label="类型" width="120" />
            <el-table-column label="地址" width="250">
              <template #default="{ row }">
                {{ row.host ? row.host + ':' + row.port : row.url }}
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.status === 'connected' ? 'success' : 'danger'">
                  {{ row.status === 'connected' ? '已连接' : '未连接' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200">
              <template #default="{ row }">
                <el-button link type="primary" size="small" @click="handleConfigDatasource(row)">配置</el-button>
                <el-button link type="danger" size="small" @click="handleDeleteDatasource(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>

        <el-card style="margin-top: 16px">
          <template #header>
            <div class="card-header">
              <span>非结构化数据 - 文件隧道</span>
            </div>
          </template>
          <el-upload
            drag
            action="#"
            :auto-upload="false"
            multiple
          >
            <el-icon class="el-icon--upload"><upload-filled /></el-icon>
            <div class="el-upload__text">
              将文件拖到此处，或<em>点击上传</em>
            </div>
            <template #tip>
              <div class="el-upload__tip">
                支持云端和本地文件交互
              </div>
            </template>
          </el-upload>
        </el-card>
      </el-tab-pane>

      <el-tab-pane label="Skills装配" name="skills">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>Skills列表</span>
              <div>
                <el-button size="small" @click="handleDownloadSkills">
                <el-icon><Download /></el-icon>
                下载
                </el-button>
                <el-button type="primary" size="small" @click="handleUploadSkill">
                <el-icon><Upload /></el-icon>
                上传
                </el-button>
              </div>
            </div>
          </template>
          <el-table :data="skills" style="width: 100%">
            <el-table-column prop="name" label="名称" width="150" />
            <el-table-column prop="type" label="类型" width="120">
              <template #default="{ row }">
                <el-tag size="small">{{ row.type }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="description" label="描述" show-overflow-tooltip />
            <el-table-column prop="version" label="版本" width="100" />
            <el-table-column prop="author" label="作者" width="120" />
            <el-table-column label="操作" width="150">
              <template #default="{ row }">
                <el-button link type="primary" size="small" @click="handleViewSkill(row)">查看</el-button>
                <el-button link type="warning" size="small" @click="handleDownloadSkill(row)">下载</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-tab-pane>

      <el-dialog v-model="skillDialogVisible" :title="skillDialogType === 'view' ? '查看技能' : '上传技能'" width="500px">
        <template v-if="skillDialogType === 'view'">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="名称">{{ currentSkill?.name }}</el-descriptions-item>
            <el-descriptions-item label="版本">{{ currentSkill?.version }}</el-descriptions-item>
            <el-descriptions-item label="类型">
              <el-tag size="small">{{ currentSkill?.type }}</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="作者">{{ currentSkill?.author }}</el-descriptions-item>
            <el-descriptions-item label="描述" :span="2">{{ currentSkill?.description }}</el-descriptions-item>
          </el-descriptions>
        </template>
        <template v-else>
          <el-form :model="skillUploadForm" label-width="100px">
            <el-form-item label="技能名称">
              <el-input v-model="skillUploadForm.name" placeholder="请输入技能名称" />
            </el-form-item>
            <el-form-item label="类型">
              <el-select v-model="skillUploadForm.type" placeholder="请选择类型" style="width: 100%">
                <el-option label="功能性" value="功能性" />
                <el-option label="流程性" value="流程性" />
              </el-select>
            </el-form-item>
            <el-form-item label="描述">
              <el-input v-model="skillUploadForm.description" type="textarea" :rows="3" placeholder="请输入技能描述" />
            </el-form-item>
            <el-form-item label="版本">
              <el-input v-model="skillUploadForm.version" placeholder="例如: 1.0.0" />
            </el-form-item>
            <el-form-item label="作者">
              <el-input v-model="skillUploadForm.author" placeholder="请输入作者名称" />
            </el-form-item>
            <el-form-item label="上传文件">
              <el-upload
                class="upload-demo"
                drag
                action="#"
                :auto-upload="false"
                :limit="1"
              >
                <el-icon class="el-icon--upload"><upload-filled /></el-icon>
                <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
              </el-upload>
            </el-form-item>
          </el-form>
        </template>
        <template #footer>
          <el-button @click="skillDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSkillDialogConfirm">确定</el-button>
        </template>
      </el-dialog>

      <el-dialog v-model="toolDialogVisible" title="添加工具" width="500px">
        <el-form :model="toolForm" label-width="100px">
          <el-form-item label="工具名称">
            <el-input v-model="toolForm.name" placeholder="请输入工具名称" />
          </el-form-item>
          <el-form-item label="描述">
            <el-input v-model="toolForm.description" type="textarea" :rows="3" placeholder="请输入工具描述" />
          </el-form-item>
          <el-form-item label="版本">
            <el-input v-model="toolForm.version" placeholder="例如: 1.0.0" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="toolDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveTool">确定</el-button>
        </template>
      </el-dialog>

      <el-tab-pane label="Tools装配" name="tools">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>Tools列表</span>
              <el-button type="primary" size="small" @click="handleAddTool">
              <el-icon><Plus /></el-icon>
              添加工具
              </el-button>
            </div>
          </template>
          <el-row :gutter="20">
            <el-col :span="8" v-for="tool in tools" :key="tool.id">
              <el-card class="tool-card" shadow="hover">
                <div class="tool-icon">
                  <el-icon :size="40"><Setting /></el-icon>
                </div>
                <div class="tool-name">{{ tool.name }}</div>
                <div class="tool-description">{{ tool.description }}</div>
                <div class="tool-version">版本: {{ tool.version }}</div>
                <el-button type="primary" style="width: 100%; margin-top: 12px" @click="handleUseTool(tool)">使用</el-button>
              </el-card>
            </el-col>
          </el-row>
        </el-card>
      </el-tab-pane>

      <el-dialog v-model="apiDialogVisible" title="添加API" width="500px">
        <el-form :model="apiForm" label-width="100px">
          <el-form-item label="API名称">
            <el-input v-model="apiForm.name" placeholder="请输入API名称" />
          </el-form-item>
          <el-form-item label="描述">
            <el-input v-model="apiForm.description" type="textarea" :rows="2" placeholder="请输入API描述" />
          </el-form-item>
          <el-form-item label="Endpoint">
            <el-input v-model="apiForm.endpoint" placeholder="例如: https://api.example.com/v1/endpoint" />
          </el-form-item>
          <el-form-item label="认证方式">
            <el-select v-model="apiForm.authType" placeholder="请选择认证方式" style="width: 100%">
              <el-option label="无认证" value="none" />
              <el-option label="API Key" value="apiKey" />
              <el-option label="Bearer Token" value="bearer" />
              <el-option label="OAuth2" value="oauth2" />
            </el-select>
          </el-form-item>
          <el-form-item label="API Key" v-if="apiForm.authType === 'apiKey'">
            <el-input v-model="apiForm.apiKey" type="password" placeholder="请输入API Key" show-password />
          </el-form-item>
          <el-form-item label="Token" v-if="apiForm.authType === 'bearer'">
            <el-input v-model="apiForm.token" type="password" placeholder="请输入Token" show-password />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="apiDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveApi">确定</el-button>
        </template>
      </el-dialog>

      <el-tab-pane label="外部行为API装配" name="apis">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>外部API列表</span>
              <el-button type="primary" size="small" @click="handleAddApi">
              <el-icon><Plus /></el-icon>
              添加API
              </el-button>
            </div>
          </template>
          <el-table :data="externalApis" style="width: 100%">
            <el-table-column prop="name" label="API名称" width="180" />
            <el-table-column prop="description" label="描述" show-overflow-tooltip />
            <el-table-column prop="endpoint" label="Endpoint" width="250" />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.status === 'active' ? 'success' : 'danger'">
                  {{ row.status === 'active' ? '可用' : '不可用' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150">
              <template #default="{ row }">
                <el-button link type="primary" size="small" @click="handleConfigApi(row)">配置</el-button>
                <el-button link type="danger" size="small" @click="handleDeleteApi(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-tab-pane>
    </el-tabs>

    <el-dialog v-model="datasourceDialogVisible" title="添加数据源" width="500px">
      <el-form :model="datasourceForm" label-width="100px">
        <el-form-item label="数据源名称">
          <el-input v-model="datasourceForm.name" placeholder="请输入数据源名称" />
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="datasourceForm.type" placeholder="请选择类型" style="width: 100%">
            <el-option label="数据库" value="数据库" />
            <el-option label="数据源API" value="数据源API" />
            <el-option label="本体库" value="本体库" />
            <el-option label="数据流" value="数据流" />
          </el-select>
        </el-form-item>
        <el-form-item label="主机地址" v-if="datasourceForm.type === '数据库'">
          <el-input v-model="datasourceForm.host" placeholder="例如: 192.168.1.100" />
        </el-form-item>
        <el-form-item label="端口" v-if="datasourceForm.type === '数据库'">
          <el-input-number v-model="datasourceForm.port" :min="1" :max="65535" style="width: 100%" />
        </el-form-item>
        <el-form-item label="API地址" v-if="datasourceForm.type === '数据源API'">
          <el-input v-model="datasourceForm.url" placeholder="例如: https://api.example.com/v1" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="datasourceDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveDatasource">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { mockDataSources, mockSkills, mockTools, mockExternalApis } from '@/mock'

const activeTab = ref('datasource')
const dataSources = ref([...mockDataSources])
const skills = ref([...mockSkills])
const tools = ref([...mockTools])
const externalApis = ref([...mockExternalApis])

const datasourceDialogVisible = ref(false)
const datasourceForm = reactive({
  name: '',
  type: '',
  host: '',
  port: 3306,
  url: ''
})

const skillDialogVisible = ref(false)
const skillDialogType = ref('view')
const currentSkill = ref(null)
const skillUploadForm = reactive({
  name: '',
  type: '',
  description: '',
  version: '',
  author: ''
})

const toolDialogVisible = ref(false)
const toolForm = reactive({
  name: '',
  description: '',
  version: ''
})

const apiDialogVisible = ref(false)
const apiForm = reactive({
  name: '',
  description: '',
  endpoint: '',
  authType: '',
  apiKey: '',
  token: ''
})

const handleAddDatasource = () => {
  datasourceForm.name = ''
  datasourceForm.type = ''
  datasourceForm.host = ''
  datasourceForm.port = 3306
  datasourceForm.url = ''
  datasourceDialogVisible.value = true
}

const saveDatasource = () => {
  if (!datasourceForm.name || !datasourceForm.type) {
    ElMessage.warning('请填写完整信息')
    return
  }
  dataSources.value.push({
    id: Date.now(),
    name: datasourceForm.name,
    type: datasourceForm.type,
    host: datasourceForm.host || '',
    port: datasourceForm.port || 0,
    url: datasourceForm.url || '',
    status: 'connected'
  })
  datasourceDialogVisible.value = false
  ElMessage.success('数据源添加成功')
}

const handleConfigDatasource = (row) => {
  ElMessage.success(`正在配置数据源：${row.name}`)
}

const handleDeleteDatasource = (row) => {
  ElMessageBox.confirm(`确定要删除数据源"${row.name}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = dataSources.value.findIndex(d => d.id === row.id)
    if (index !== -1) {
      dataSources.value.splice(index, 1)
    }
    ElMessage.success('数据源已删除')
  })
}

const handleDownloadSkills = () => {
  const downloadList = skills.value.map(s => s.name).join('、')
  ElMessage.success(`已批量下载技能包：${downloadList}`)
}

const handleUploadSkill = () => {
  skillDialogType.value = 'upload'
  skillUploadForm.name = ''
  skillUploadForm.type = ''
  skillUploadForm.description = ''
  skillUploadForm.version = ''
  skillUploadForm.author = ''
  skillDialogVisible.value = true
}

const handleViewSkill = (row) => {
  skillDialogType.value = 'view'
  currentSkill.value = row
  skillDialogVisible.value = true
}

const handleDownloadSkill = (row) => {
  ElMessage.success(`正在下载技能：${row.name}`)
}

const handleSkillDialogConfirm = () => {
  if (skillDialogType.value === 'upload') {
    if (!skillUploadForm.name || !skillUploadForm.type) {
      ElMessage.warning('请填写完整信息')
      return
    }
    skills.value.unshift({
      id: Date.now(),
      name: skillUploadForm.name,
      type: skillUploadForm.type,
      description: skillUploadForm.description,
      version: skillUploadForm.version || '1.0.0',
      author: skillUploadForm.author || '未知'
    })
    ElMessage.success('技能上传成功')
  }
  skillDialogVisible.value = false
}

const handleAddTool = () => {
  toolForm.name = ''
  toolForm.description = ''
  toolForm.version = ''
  toolDialogVisible.value = true
}

const saveTool = () => {
  if (!toolForm.name) {
    ElMessage.warning('请填写工具名称')
    return
  }
  tools.value.unshift({
    id: Date.now(),
    name: toolForm.name,
    description: toolForm.description || '',
    version: toolForm.version || '1.0.0'
  })
  toolDialogVisible.value = false
  ElMessage.success('工具添加成功')
}

const handleUseTool = (tool) => {
  ElMessage.success(`正在加载工具：${tool.name}`)
}

const handleAddApi = () => {
  apiForm.name = ''
  apiForm.description = ''
  apiForm.endpoint = ''
  apiForm.authType = ''
  apiForm.apiKey = ''
  apiForm.token = ''
  apiDialogVisible.value = true
}

const saveApi = () => {
  if (!apiForm.name || !apiForm.endpoint) {
    ElMessage.warning('请填写API名称和Endpoint')
    return
  }
  externalApis.value.unshift({
    id: Date.now(),
    name: apiForm.name,
    description: apiForm.description || '',
    endpoint: apiForm.endpoint,
    status: 'active'
  })
  apiDialogVisible.value = false
  ElMessage.success('API添加成功')
}

const handleConfigApi = (row) => {
  ElMessage.success(`正在配置API：${row.name}`)
}

const handleDeleteApi = (row) => {
  ElMessageBox.confirm(`确定要删除API"${row.name}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = externalApis.value.findIndex(a => a.id === row.id)
    if (index !== -1) {
      externalApis.value.splice(index, 1)
    }
    ElMessage.success('API已删除')
  })
}
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tool-card {
  margin-bottom: 20px;
  text-align: center;
}

.tool-icon {
  color: #409EFF;
  margin-bottom: 12px;
}

.tool-name {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 8px;
}

.tool-description {
  color: #606266;
  font-size: 14px;
  margin-bottom: 8px;
}

.tool-version {
  color: #909399;
  font-size: 12px;
}
</style>
