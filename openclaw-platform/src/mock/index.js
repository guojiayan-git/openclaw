import { ref } from 'vue'

export const mockTasks = [
  {
    id: 1,
    name: '数据清洗定时任务',
    description: '每天凌晨2点执行数据清洗和预处理',
    cron: '0 2 * * *',
    status: 'running',
    contributor: '张三',
    createTime: '2024-04-15 10:30:00',
    published: false
  },
  {
    id: 2,
    name: '周报生成任务',
    description: '每周一早上8点自动生成周报',
    cron: '0 8 * * 1',
    status: 'stopped',
    contributor: '李四',
    createTime: '2024-04-10 14:20:00',
    published: true
  },
  {
    id: 3,
    name: '数据同步任务',
    description: '每小时同步数据库到云端',
    cron: '0 * * * *',
    status: 'running',
    contributor: '王五',
    createTime: '2024-04-12 09:15:00',
    published: false
  }
]

export const mockTaskTemplates = [
  {
    id: 101,
    name: '通用数据清洗模板',
    description: '适用于大多数结构化数据的清洗流程',
    contributor: '技术部',
    downloadCount: 128,
    tags: ['数据处理', '自动化']
  },
  {
    id: 102,
    name: '日志分析模板',
    description: '自动分析系统日志，生成异常报告',
    contributor: '运维组',
    downloadCount: 89,
    tags: ['日志', '监控']
  },
  {
    id: 103,
    name: '报表生成模板',
    description: '自动生成Excel和PDF格式报表',
    contributor: '数据组',
    downloadCount: 256,
    tags: ['报表', '导出']
  }
]

export const publishedTasks = ref([
  {
    id: 201,
    name: '数据清洗定时任务',
    description: '每天凌晨2点执行数据清洗和预处理',
    cron: '0 2 * * *',
    contributor: '张三',
    publishTime: '2024-04-18 10:30:00',
    tags: ['数据处理', '定时任务'],
    downloadCount: 45
  }
])

export function publishTask(task) {
  publishedTasks.value.unshift({
    id: Date.now(),
    name: task.name,
    description: task.description,
    cron: task.cron,
    contributor: task.contributor,
    publishTime: new Date().toLocaleString(),
    tags: ['定时任务'],
    downloadCount: 0
  })
}

export const mockModels = [
  {
    id: 1,
    name: 'GPT-4',
    type: 'LLM',
    provider: 'OpenAI',
    status: 'online',
    tokensUsed: 125800,
    balance: 850.50,
    apiKey: 'sk-********************'
  },
  {
    id: 2,
    name: 'Claude-3',
    type: 'LLM',
    provider: 'Anthropic',
    status: 'online',
    tokensUsed: 89600,
    balance: 420.30,
    apiKey: 'sk-********************'
  },
  {
    id: 3,
    name: 'Whisper',
    type: 'STT',
    provider: 'OpenAI',
    status: 'online',
    tokensUsed: 45200,
    balance: 150.00,
    apiKey: 'sk-********************'
  },
  {
    id: 4,
    name: 'OCR识别引擎',
    type: '图片识别',
    provider: '本地',
    status: 'offline',
    tokensUsed: 0,
    balance: 0,
    apiKey: ''
  }
]

export const mockAgents = [
  {
    id: 1,
    name: '数据分析助手',
    description: '专业的数据分析和可视化智能体',
    avatar: '/agent-data.svg',
    category: '数据处理',
    rating: 4.8,
    usedCount: 3256
  },
  {
    id: 2,
    name: '代码生成器',
    description: '自动生成各种编程语言代码',
    avatar: '/agent-code.svg',
    category: '开发工具',
    rating: 4.9,
    usedCount: 8742
  },
  {
    id: 3,
    name: '文档翻译官',
    description: '支持多语言文档翻译',
    avatar: '/agent-translate.svg',
    category: '翻译',
    rating: 4.7,
    usedCount: 2189
  },
  {
    id: 4,
    name: '会议纪要助手',
    description: '自动整理会议录音，生成纪要',
    avatar: '/agent-meeting.svg',
    category: '办公',
    rating: 4.6,
    usedCount: 1567
  }
]

export const mockDataSources = [
  {
    id: 1,
    name: 'MySQL主库',
    type: '数据库',
    host: '192.168.1.100',
    port: 3306,
    status: 'connected'
  },
  {
    id: 2,
    name: 'MongoDB集群',
    type: '数据库',
    host: '192.168.1.101',
    port: 27017,
    status: 'connected'
  },
  {
    id: 3,
    name: 'REST API接口',
    type: '数据源API',
    url: 'https://api.example.com/v1',
    status: 'connected'
  }
]

export const mockSkills = [
  {
    id: 1,
    name: '数据去重',
    type: '功能性',
    description: '去除数据集中的重复记录',
    version: '1.2.0',
    author: '技术部'
  },
  {
    id: 2,
    name: '格式转换',
    type: '功能性',
    description: 'CSV、JSON、Excel等格式互转',
    version: '2.0.1',
    author: '数据组'
  },
  {
    id: 3,
    name: '数据可视化',
    type: '流程性',
    description: '生成各种图表和报告',
    version: '1.5.0',
    author: '可视化组'
  }
]

export const mockTools = [
  {
    id: 1,
    name: 'PDF处理工具',
    description: 'PDF合并、拆分、转换',
    version: '3.1.0'
  },
  {
    id: 2,
    name: '图片压缩工具',
    description: '批量压缩图片',
    version: '2.0.0'
  },
  {
    id: 3,
    name: '文件同步工具',
    description: '多平台文件同步',
    version: '1.8.5'
  }
]

export const mockExternalApis = [
  {
    id: 1,
    name: '天气查询API',
    description: '获取全球天气数据',
    endpoint: 'https://weather-api.example.com',
    status: 'active'
  },
  {
    id: 2,
    name: '股票数据API',
    description: '实时股票行情数据',
    endpoint: 'https://stock-api.example.com',
    status: 'active'
  }
]

export const mockSoulMd = `# 我的角色定位

## 身份设定
我是一个专业的数据处理智能体，专注于帮助用户完成各类数据处理任务。

## 核心能力
- 数据分析与清洗
- 报表生成
- 自动化工作流
- 多格式数据转换

## 工作风格
严谨、高效、注重细节，追求数据的准确性和完整性。
`

export const mockMemoryMd = `# 纪律约束

## 工作原则
1. 保护用户数据隐私，绝不泄露任何敏感信息
2. 严格按照用户要求执行任务，不擅自修改需求
3. 保持专业态度，提供高质量的服务
4. 及时反馈任务进度和遇到的问题

## 注意事项
- 不编造数据
- 不超越权限操作
- 保持客观中立
`
