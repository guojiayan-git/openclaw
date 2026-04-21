<template>
  <div class="discipline">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>纪律约束 - memory.md</span>
          <div>
            <el-button size="small" @click="handleOptimize">
            <el-icon><MagicStick /></el-icon>
            一键优化
            </el-button>
            <el-button type="primary" size="small" @click="handleSave">
            <el-icon><Check /></el-icon>
            保存
            </el-button>
          </div>
        </div>
      </template>

      <el-alert
        title="提示"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      >
        <template #default>
          推荐通过Agent自己修改此文档，也可以手动编辑。一键优化功能可以压缩和优化内容。
        </template>
      </el-alert>

      <el-input
        v-model="content"
        type="textarea"
        :rows="20"
        placeholder="请编辑纪律约束内容..."
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { mockMemoryMd } from '@/mock'

const content = ref(mockMemoryMd)

const handleSave = () => {
  ElMessage.success('memory.md 保存成功')
}

const handleOptimize = () => {
  ElMessage.success('一键优化完成，内容已压缩优化')
}
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
