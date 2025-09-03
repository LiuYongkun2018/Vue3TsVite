<template>
  <div class="computed-watch-demo">
    <div class="demo-section">
      <h2 class="demo-title">计算属性与监听器 Demo</h2>
      
      <!-- 计算属性示例 -->
      <div class="demo-content">
        <h3>1. 计算属性 (computed)</h3>
        <div class="input-group">
          <label>名字: </label>
          <input v-model="firstName" placeholder="输入名字" />
          <label>姓氏: </label>
          <input v-model="lastName" placeholder="输入姓氏" />
        </div>
        <p>全名 (计算属性): {{ fullName }}</p>
        <p>全名长度: {{ fullNameLength }}</p>
        <p>是否为有效姓名: {{ isValidName ? '是' : '否' }}</p>
      </div>
    </div>

    <div class="demo-section">
      <!-- 可写计算属性 -->
      <div class="demo-content">
        <h3>2. 可写计算属性</h3>
        <p>完整姓名: {{ fullNameWritable }}</p>
        <input v-model="fullNameWritable" placeholder="输入完整姓名 (格式: 姓 名)" />
        <p>分解后 - 名字: {{ firstName }}, 姓氏: {{ lastName }}</p>
      </div>
    </div>

    <div class="demo-section">
      <!-- watch 示例 -->
      <div class="demo-content">
        <h3>3. 侦听器 (watch)</h3>
        <div class="input-group">
          <label>搜索关键词: </label>
          <input v-model="searchKeyword" placeholder="输入搜索关键词" />
        </div>
        <p>搜索状态: {{ searchStatus }}</p>
        <div v-if="searchResults.length > 0">
          <h4>搜索结果:</h4>
          <ul>
            <li v-for="result in searchResults" :key="result.id">
              {{ result.name }} - {{ result.category }}
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- watchEffect 示例 -->
      <div class="demo-content">
        <h3>4. 立即执行侦听器 (watchEffect)</h3>
        <div class="input-group">
          <label>数字1: </label>
          <input v-model.number="num1" type="number" />
          <label>数字2: </label>
          <input v-model.number="num2" type="number" />
        </div>
        <p>计算日志: {{ calculationLog }}</p>
        <p>最后计算时间: {{ lastCalculationTime }}</p>
      </div>
    </div>

    <div class="demo-section">
      <!-- 深度监听 -->
      <div class="demo-content">
        <h3>5. 深度监听</h3>
        <div class="user-form">
          <h4>用户信息:</h4>
          <div class="input-group">
            <label>姓名: </label>
            <input v-model="userInfo.name" />
            <label>年龄: </label>
            <input v-model.number="userInfo.age" type="number" />
            <label>邮箱: </label>
            <input v-model="userInfo.email" />
          </div>
          <div class="input-group">
            <label>城市: </label>
            <input v-model="userInfo.address.city" />
            <label>街道: </label>
            <input v-model="userInfo.address.street" />
          </div>
        </div>
        <div class="change-log">
          <h4>变更日志:</h4>
          <div class="log-container">
            <div v-for="(log, index) in changeLog" :key="index" class="log-item">
              {{ log }}
            </div>
          </div>
          <button @click="clearChangeLog">清除日志</button>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 停止监听 -->
      <div class="demo-content">
        <h3>6. 停止监听</h3>
        <p>计数器: {{ counter }}</p>
        <p>监听状态: {{ counterWatchActive ? '监听中' : '已停止' }}</p>
        <button @click="counter++">增加计数</button>
        <button @click="toggleCounterWatch">
          {{ counterWatchActive ? '停止监听' : '开始监听' }}
        </button>
        <div v-if="counterLogs.length > 0">
          <h4>计数器变化日志:</h4>
          <ul>
            <li v-for="(log, index) in counterLogs" :key="index">{{ log }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, watchEffect, nextTick } from 'vue'
import type { WatchStopHandle } from 'vue'

// 基础响应式数据
const firstName = ref('张')
const lastName = ref('三')
const searchKeyword = ref('')
const searchStatus = ref('等待输入...')
const searchResults = ref<Array<{id: number, name: string, category: string}>>([])

// 计算属性示例
const fullName = computed(() => {
  return `${lastName.value} ${firstName.value}`
})

const fullNameLength = computed(() => {
  return fullName.value.length
})

const isValidName = computed(() => {
  return firstName.value.trim().length > 0 && lastName.value.trim().length > 0
})

// 可写计算属性
const fullNameWritable = computed({
  get() {
    return `${lastName.value} ${firstName.value}`
  },
  set(value: string) {
    const parts = value.split(' ')
    if (parts.length >= 2) {
      lastName.value = parts[0]
      firstName.value = parts.slice(1).join(' ')
    }
  }
})

// watchEffect 示例数据
const num1 = ref(0)
const num2 = ref(0)
const calculationLog = ref('')
const lastCalculationTime = ref('')

// 深度监听示例数据
const userInfo = reactive({
  name: '李四',
  age: 25,
  email: 'lisi@example.com',
  address: {
    city: '北京',
    street: '朝阳区'
  }
})

const changeLog = ref<string[]>([])

// 停止监听示例
const counter = ref(0)
const counterWatchActive = ref(true)
const counterLogs = ref<string[]>([])
let counterWatchStop: WatchStopHandle | null = null

// 模拟搜索数据
const mockData = [
  { id: 1, name: 'Vue.js', category: '前端框架' },
  { id: 2, name: 'React', category: '前端框架' },
  { id: 3, name: 'Angular', category: '前端框架' },
  { id: 4, name: 'TypeScript', category: '编程语言' },
  { id: 5, name: 'JavaScript', category: '编程语言' },
  { id: 6, name: 'Node.js', category: '后端技术' },
  { id: 7, name: 'Express', category: '后端框架' },
  { id: 8, name: 'Vite', category: '构建工具' }
]

// 方法
const clearChangeLog = () => {
  changeLog.value = []
}

const toggleCounterWatch = () => {
  if (counterWatchActive.value) {
    // 停止监听
    if (counterWatchStop) {
      counterWatchStop()
      counterWatchStop = null
    }
    counterWatchActive.value = false
  } else {
    // 开始监听
    startCounterWatch()
    counterWatchActive.value = true
  }
}

const startCounterWatch = () => {
  counterWatchStop = watch(counter, (newValue, oldValue) => {
    const now = new Date().toLocaleTimeString()
    counterLogs.value.push(`${now}: 计数器从 ${oldValue} 变为 ${newValue}`)
  })
}

// 侦听搜索关键词
watch(
  searchKeyword,
  async (newKeyword) => {
    if (!newKeyword.trim()) {
      searchStatus.value = '等待输入...'
      searchResults.value = []
      return
    }

    searchStatus.value = '搜索中...'
    
    // 模拟异步搜索
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const results = mockData.filter(item => 
      item.name.toLowerCase().includes(newKeyword.toLowerCase()) ||
      item.category.includes(newKeyword)
    )
    
    searchResults.value = results
    searchStatus.value = `找到 ${results.length} 个结果`
  },
  { immediate: false }
)

// watchEffect 示例 - 自动追踪依赖
watchEffect(() => {
  const sum = num1.value + num2.value
  const product = num1.value * num2.value
  calculationLog.value = `${num1.value} + ${num2.value} = ${sum}, ${num1.value} × ${num2.value} = ${product}`
  lastCalculationTime.value = new Date().toLocaleTimeString()
})

// 深度监听用户信息
watch(
  userInfo,
  (newValue, oldValue) => {
    const now = new Date().toLocaleTimeString()
    changeLog.value.push(`${now}: 用户信息已更新`)
    
    // 限制日志数量
    if (changeLog.value.length > 10) {
      changeLog.value = changeLog.value.slice(-10)
    }
  },
  { 
    deep: true,
    flush: 'post' // 在DOM更新后执行
  }
)

// 监听特定属性
watch(
  () => userInfo.name,
  (newName, oldName) => {
    if (oldName) {
      const now = new Date().toLocaleTimeString()
      changeLog.value.push(`${now}: 姓名从 "${oldName}" 改为 "${newName}"`)
    }
  }
)

// 启动计数器监听
startCounterWatch()
</script>

<style scoped>
h3 {
  color: #409eff;
  margin-bottom: 15px;
}

h4 {
  color: #666;
  margin: 15px 0 10px 0;
}

.input-group {
  margin: 15px 0;
}

.input-group label {
  display: inline-block;
  width: 80px;
  font-weight: bold;
  margin-right: 5px;
}

.input-group input {
  margin-right: 15px;
  margin-bottom: 5px;
}

.user-form {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.change-log {
  background-color: #f5f5f5;
  padding: 15px;
  border-radius: 8px;
}

.log-container {
  max-height: 200px;
  overflow-y: auto;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 10px;
  margin: 10px 0;
}

.log-item {
  padding: 5px 0;
  border-bottom: 1px solid #f0f0f0;
  font-family: 'Courier New', monospace;
  font-size: 12px;
}

.log-item:last-child {
  border-bottom: none;
}

ul {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 4px;
}

li {
  margin: 5px 0;
}

button {
  margin: 5px;
}
</style>
