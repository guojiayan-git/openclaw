<template>
  <div class="app-space">
    <el-tabs v-model="activeTab">
      <el-tab-pane label="智能体广场" name="agents">
        <el-row :gutter="20">
          <el-col :span="6" v-for="agent in agents" :key="agent.id">
            <el-card class="agent-card" shadow="hover">
              <div class="agent-avatar">
                <el-avatar :size="80" :src="agent.avatar" />
              </div>
              <div class="agent-name">{{ agent.name }}</div>
              <div class="agent-description">{{ agent.description }}</div>
              <div class="agent-meta">
                <el-tag size="small" type="info">{{ agent.category }}</el-tag>
              </div>
              <div class="agent-stats">
                <span><el-icon><Star /></el-icon> {{ agent.rating }}</span>
                <span><el-icon><View /></el-icon> {{ agent.usedCount.toLocaleString() }}</span>
              </div>
              <el-button type="primary" style="width: 100%; margin-top: 12px" @click="handleUseAgent(agent)">立即使用</el-button>
            </el-card>
          </el-col>
        </el-row>
      </el-tab-pane>

      <el-tab-pane label="任务广场" name="tasks">
        <el-card>
          <el-tabs v-model="taskSubTab" style="margin-top: -10px">
            <el-tab-pane label="公共模板" name="public">
              <el-table :data="taskTemplates" style="width: 100%">
                <el-table-column prop="name" label="任务模板名称" width="200" />
                <el-table-column prop="description" label="描述" show-overflow-tooltip />
                <el-table-column prop="contributor" label="贡献者" width="120" />
                <el-table-column prop="downloadCount" label="下载次数" width="120">
                  <template #default="{ row }">
                    {{ row.downloadCount.toLocaleString() }}
                  </template>
                </el-table-column>
                <el-table-column label="标签" width="200">
                  <template #default="{ row }">
                    <el-tag v-for="tag in row.tags" :key="tag" size="small" style="margin-right: 4px">{{ tag }}</el-tag>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="150" fixed="right">
                  <template #default="{ row }">
                    <el-button link type="primary" size="small" @click="handleUseTemplate(row)">
                      一键使用
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="我发布的任务" name="mine">
              <el-table :data="publishedTasks" style="width: 100%">
                <el-table-column prop="name" label="任务名称" width="200" />
                <el-table-column prop="description" label="描述" show-overflow-tooltip />
                <el-table-column prop="cron" label="定时表达式" width="150" />
                <el-table-column prop="contributor" label="贡献者" width="120">
                  <template #default="{ row }">
                    <el-tag type="success">{{ row.contributor }}</el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="publishTime" label="发布时间" width="180" />
                <el-table-column label="标签" width="150">
                  <template #default="{ row }">
                    <el-tag v-for="tag in row.tags" :key="tag" size="small" style="margin-right: 4px">{{ tag }}</el-tag>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="120" fixed="right">
                  <template #default="{ row }">
                    <el-button link type="primary" size="small" @click="handleUsePublishedTask(row)">
                      使用
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>
              <el-empty v-if="publishedTasks.length === 0" description="暂无发布的任务" />
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { mockAgents, mockTaskTemplates, publishedTasks } from '@/mock'

const activeTab = ref('agents')
const taskSubTab = ref('public')
const agents = ref([...mockAgents])
const taskTemplates = ref([...mockTaskTemplates])

const handleUseTemplate = (template) => {
  ElMessage.success(`已将"${template.name}"转换为我的任务`)
}

const handleUsePublishedTask = (task) => {
  ElMessage.success(`已将发布的任务"${task.name}"添加到我的任务列表`)
}

const handleUseAgent = (agent) => {
  ElMessage.success(`已开始使用智能体：${agent.name}`)
}
</script>

<style scoped>
.agent-card {
  margin-bottom: 20px;
  text-align: center;
}

.agent-avatar {
  margin-bottom: 12px;
}

.agent-name {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 8px;
}

.agent-description {
  color: #606266;
  font-size: 14px;
  margin-bottom: 12px;
  height: 40px;
  overflow: hidden;
}

.agent-meta {
  margin-bottom: 12px;
}

.agent-stats {
  display: flex;
  justify-content: center;
  gap: 16px;
  color: #909399;
  font-size: 14px;
}

.agent-stats span {
  display: flex;
  align-items: center;
  gap: 4px;
}
</style>
