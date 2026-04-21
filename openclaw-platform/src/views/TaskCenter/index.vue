<template>
  <div class="task-center">
    <el-card class="header-card">
      <div class="header-actions">
        <el-button type="primary" @click="openTaskDialog">
        <el-icon><Plus /></el-icon>
        新建任务
        </el-button>
        <el-button @click="refreshTasks">
        <el-icon><Refresh /></el-icon>
        刷新
        </el-button>
      </div>
    </el-card>

    <el-card style="margin-top: 16px">
      <el-table :data="tasks" style="width: 100%">
        <el-table-column prop="name" label="任务名称" width="200" />
        <el-table-column prop="description" label="描述" show-overflow-tooltip />
        <el-table-column prop="cron" label="定时表达式" width="150" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'running' ? 'success' : 'info'">
              {{ row.status === 'running' ? '运行中' : '已停止' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="contributor" label="贡献者" width="120">
          <template #default="{ row }">
            <span>{{ row.contributor }}</span>
          </template>
        </el-table-column>
        <el-table-column label="发布状态" width="120">
          <template #default="{ row }">
            <el-tag v-if="row.published" type="success" size="small">
              ✓ 已发布
            </el-tag>
            <el-tag v-else type="info" size="small">未发布</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="handleStart(row)" v-if="row.status === 'stopped'">
              启动
            </el-button>
            <el-button link type="warning" size="small" @click="handleStop(row)" v-if="row.status === 'running'">
              停止
            </el-button>
            <el-button link type="primary" size="small" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button link type="info" size="small" @click="handleCopy(row)">
              复制
            </el-button>
            <el-button link type="success" size="small" @click="handlePublish(row)" v-if="!row.published">
              发布
            </el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="taskDialogVisible" :title="isEdit ? '编辑任务' : '新建任务'" width="600px">
      <el-form :model="taskForm" label-width="100px">
        <el-form-item label="任务名称">
          <el-input v-model="taskForm.name" placeholder="请输入任务名称" />
        </el-form-item>
        <el-form-item label="任务描述">
          <el-input v-model="taskForm.description" type="textarea" :rows="3" placeholder="请输入任务描述" />
        </el-form-item>
        <el-form-item label="定时表达式">
          <el-input v-model="taskForm.cron" placeholder="例如: 0 2 * * *" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="taskDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveTask">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { mockTasks, publishTask } from '@/mock'

const tasks = ref([...mockTasks])
const taskDialogVisible = ref(false)
const isEdit = ref(false)
const currentTaskId = ref(null)

const taskForm = reactive({
  name: '',
  description: '',
  cron: ''
})

const openTaskDialog = () => {
  isEdit.value = false
  currentTaskId.value = null
  taskForm.name = ''
  taskForm.description = ''
  taskForm.cron = ''
  taskDialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  currentTaskId.value = row.id
  taskForm.name = row.name
  taskForm.description = row.description
  taskForm.cron = row.cron
  taskDialogVisible.value = true
}

const saveTask = () => {
  if (!taskForm.name || !taskForm.cron) {
    ElMessage.warning('请填写完整信息')
    return
  }

  if (isEdit.value) {
    const index = tasks.value.findIndex(t => t.id === currentTaskId.value)
    if (index !== -1) {
      tasks.value[index] = {
        ...tasks.value[index],
        ...taskForm
      }
    }
    ElMessage.success('任务更新成功')
  } else {
    tasks.value.unshift({
      id: Date.now(),
      ...taskForm,
      status: 'stopped',
      contributor: '当前用户',
      createTime: new Date().toLocaleString(),
      published: false
    })
    ElMessage.success('任务创建成功')
  }
  taskDialogVisible.value = false
}

const handleStart = (row) => {
  row.status = 'running'
  ElMessage.success('任务已启动')
}

const handleStop = (row) => {
  row.status = 'stopped'
  ElMessage.success('任务已停止')
}

const handleCopy = (row) => {
  const newTask = {
    ...row,
    id: Date.now(),
    name: row.name + ' (副本)',
    status: 'stopped',
    createTime: new Date().toLocaleString(),
    published: false
  }
  tasks.value.unshift(newTask)
  ElMessage.success('任务已复制')
}

const handlePublish = (row) => {
  ElMessageBox.confirm(
    `确定要将任务"${row.name}"发布到任务广场吗？\n\n贡献者将标注为：${row.contributor}`,
    '发布到任务广场',
    {
      confirmButtonText: '确定发布',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    row.published = true
    publishTask(row)
    ElMessage.success(`任务"${row.name}"已成功发布到任务广场！贡献者：${row.contributor}`)
  })
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除此任务吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = tasks.value.findIndex(t => t.id === row.id)
    if (index !== -1) {
      tasks.value.splice(index, 1)
    }
    ElMessage.success('任务已删除')
  })
}

const refreshTasks = () => {
  ElMessage.success('列表已刷新')
}
</script>

<style scoped>
.header-card .header-actions {
  display: flex;
  gap: 12px;
}
</style>
