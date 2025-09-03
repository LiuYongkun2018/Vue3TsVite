<template>
  <div class="pinia-demo">
    <div class="demo-section">
      <h2 class="demo-title">Pinia 状态管理 Demo</h2>
      
      <!-- Option Store 示例 -->
      <div class="demo-content">
        <h3>1. Option Store (类似 Vuex)</h3>
        <div class="store-display">
          <h4>计数器 Store:</h4>
          <p>计数: {{ counterStore.count }}</p>
          <p>双倍计数 (getter): {{ counterStore.doubleCount }}</p>
          <p>问候语: {{ counterStore.greeting }}</p>
          <div>
            <button @click="counterStore.increment()">增加</button>
            <button @click="counterStore.decrement()">减少</button>
            <input v-model="newName" placeholder="输入新名称" />
            <button @click="updateName">更新名称</button>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- Composition Store 示例 -->
      <div class="demo-content">
        <h3>2. Composition Store (组合式API风格)</h3>
        <div class="store-display">
          <h4>用户 Store:</h4>
          <p>{{ userStore.userInfo }}</p>
          <div class="user-controls">
            <input v-model="userForm.name" placeholder="姓名" />
            <input v-model.number="userForm.age" type="number" placeholder="年龄" />
            <input v-model="userForm.email" placeholder="邮箱" />
            <button @click="updateUser">更新用户信息</button>
            <button @click="userStore.incrementAge()">年龄+1</button>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- Store 之间的通信 -->
      <div class="demo-content">
        <h3>3. Store 持久化和重置</h3>
        <div class="store-actions">
          <button @click="saveToLocalStorage">保存到本地存储</button>
          <button @click="loadFromLocalStorage">从本地存储加载</button>
          <button @click="resetStores">重置所有Store</button>
          <button @click="exportStoreData">导出Store数据</button>
        </div>
        <div v-if="exportedData" class="exported-data">
          <h4>导出的数据:</h4>
          <pre>{{ exportedData }}</pre>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 异步 Actions -->
      <div class="demo-content">
        <h3>4. 异步 Actions</h3>
        <div class="async-demo">
          <h4>模拟API调用:</h4>
          <p>状态: {{ apiStatus }}</p>
          <p v-if="apiData">数据: {{ JSON.stringify(apiData) }}</p>
          <p v-if="apiError" style="color: red;">错误: {{ apiError }}</p>
          <button @click="fetchUserData" :disabled="loading">
            {{ loading ? '加载中...' : '获取用户数据' }}
          </button>
          <button @click="clearApiData">清除数据</button>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- Store 订阅 -->
      <div class="demo-content">
        <h3>5. Store 状态订阅</h3>
        <div class="subscription-demo">
          <h4>状态变化日志:</h4>
          <div class="subscription-controls">
            <button @click="toggleSubscription">
              {{ subscriptionActive ? '停止订阅' : '开始订阅' }}
            </button>
            <button @click="clearSubscriptionLogs">清除日志</button>
          </div>
          <div class="logs-container">
            <div v-for="(log, index) in subscriptionLogs" :key="index" class="log-item">
              <span class="timestamp">{{ log.timestamp }}</span>
              <span class="action">{{ log.action }}</span>
              <span class="payload">{{ log.payload }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 多个组件共享状态 -->
      <div class="demo-content">
        <h3>6. 多组件状态共享</h3>
        <p>以下两个组件共享同一个Store状态:</p>
        <div class="shared-components">
          <PiniaComponent1 />
          <PiniaComponent2 />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { useCounterStore, useUserStore } from '@/stores'
import PiniaComponent1 from '@/components/PiniaComponent1.vue'
import PiniaComponent2 from '@/components/PiniaComponent2.vue'

// 使用 stores
const counterStore = useCounterStore()
const userStore = useUserStore()

// 本地数据
const newName = ref('')
const userForm = reactive({
  name: '',
  age: 0,
  email: ''
})

// 异步状态
const loading = ref(false)
const apiStatus = ref('等待调用')
const apiData = ref(null)
const apiError = ref('')

// 导出数据
const exportedData = ref('')

// 订阅相关
const subscriptionActive = ref(false)
const subscriptionLogs = ref<Array<{timestamp: string, action: string, payload: string}>>([])
let unsubscribe: (() => void) | null = null

// 计算属性
const currentStoreState = computed(() => {
  return {
    counter: {
      count: counterStore.count,
      name: counterStore.name
    },
    user: {
      name: userStore.name,
      age: userStore.age,
      email: userStore.email
    }
  }
})

// 方法
const updateName = () => {
  if (newName.value.trim()) {
    counterStore.setName(newName.value)
    newName.value = ''
  }
}

const updateUser = () => {
  userStore.updateUser(userForm.name, userForm.age, userForm.email)
  // 清空表单
  userForm.name = ''
  userForm.age = 0
  userForm.email = ''
}

const saveToLocalStorage = () => {
  const storeData = currentStoreState.value
  localStorage.setItem('piniaStoreData', JSON.stringify(storeData))
  alert('数据已保存到本地存储')
}

const loadFromLocalStorage = () => {
  try {
    const stored = localStorage.getItem('piniaStoreData')
    if (stored) {
      const data = JSON.parse(stored)
      // 恢复 counter store
      counterStore.$patch(data.counter)
      // 恢复 user store
      userStore.name = data.user.name
      userStore.age = data.user.age
      userStore.email = data.user.email
      alert('数据已从本地存储恢复')
    } else {
      alert('没有找到保存的数据')
    }
  } catch (error) {
    alert('加载数据失败')
  }
}

const resetStores = () => {
  counterStore.$reset()
  // 手动重置 composition store
  userStore.name = '张三'
  userStore.age = 25
  userStore.email = 'zhangsan@example.com'
  alert('所有Store已重置')
}

const exportStoreData = () => {
  exportedData.value = JSON.stringify(currentStoreState.value, null, 2)
}

const fetchUserData = async () => {
  loading.value = true
  apiStatus.value = '加载中...'
  apiError.value = ''
  
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // 模拟随机成功/失败
    if (Math.random() > 0.2) {
      apiData.value = {
        id: Math.floor(Math.random() * 1000),
        name: `用户${Math.floor(Math.random() * 100)}`,
        email: `user${Math.floor(Math.random() * 100)}@example.com`,
        avatar: `https://api.dicebear.com/6.x/avataaars/svg?seed=${Math.random()}`
      }
      apiStatus.value = '数据加载成功'
    } else {
      throw new Error('模拟网络错误')
    }
  } catch (error) {
    apiError.value = error instanceof Error ? error.message : '未知错误'
    apiStatus.value = '加载失败'
    apiData.value = null
  } finally {
    loading.value = false
  }
}

const clearApiData = () => {
  apiData.value = null
  apiError.value = ''
  apiStatus.value = '等待调用'
}

const toggleSubscription = () => {
  if (subscriptionActive.value) {
    // 停止订阅
    if (unsubscribe) {
      unsubscribe()
      unsubscribe = null
    }
    subscriptionActive.value = false
  } else {
    // 开始订阅
    startSubscription()
    subscriptionActive.value = true
  }
}

const startSubscription = () => {
  // 订阅 counter store 变化
  unsubscribe = counterStore.$onAction(({
    name, // action 名称
    store, // store 实例
    args, // action 参数
    after, // action 完成后的钩子
    onError, // action 出错时的钩子
  }) => {
    const timestamp = new Date().toLocaleTimeString()
    subscriptionLogs.value.push({
      timestamp,
      action: `Counter.${name}`,
      payload: args.length > 0 ? JSON.stringify(args) : '无参数'
    })

    after((result) => {
      subscriptionLogs.value.push({
        timestamp: new Date().toLocaleTimeString(),
        action: `Counter.${name} 完成`,
        payload: `结果: ${JSON.stringify(result || 'void')}`
      })
    })

    onError((error) => {
      subscriptionLogs.value.push({
        timestamp: new Date().toLocaleTimeString(),
        action: `Counter.${name} 错误`,
        payload: `错误: ${error.message}`
      })
    })
  })
}

const clearSubscriptionLogs = () => {
  subscriptionLogs.value = []
}

// 生命周期
onMounted(() => {
  // 初始化用户表单
  userForm.name = userStore.name
  userForm.age = userStore.age
  userForm.email = userStore.email
})

onUnmounted(() => {
  if (unsubscribe) {
    unsubscribe()
  }
})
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

.store-display {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
}

.user-controls {
  margin-top: 15px;
}

.user-controls input {
  margin: 5px;
  width: 120px;
}

.store-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 15px 0;
}

.exported-data {
  background-color: #f5f5f5;
  padding: 15px;
  border-radius: 8px;
  margin-top: 15px;
}

.exported-data pre {
  font-size: 12px;
  color: #2c3e50;
  overflow-x: auto;
}

.async-demo {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
}

.subscription-demo {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
}

.subscription-controls {
  margin-bottom: 15px;
}

.logs-container {
  max-height: 250px;
  overflow-y: auto;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 10px;
}

.log-item {
  display: flex;
  gap: 10px;
  padding: 5px 0;
  border-bottom: 1px solid #f0f0f0;
  font-family: 'Courier New', monospace;
  font-size: 12px;
}

.log-item:last-child {
  border-bottom: none;
}

.timestamp {
  color: #666;
  min-width: 80px;
}

.action {
  color: #409eff;
  font-weight: bold;
  min-width: 120px;
}

.payload {
  color: #2c3e50;
  flex: 1;
}

.shared-components {
  display: flex;
  gap: 20px;
  margin: 15px 0;
}

button {
  margin: 5px;
}

input {
  margin: 5px;
}
</style>
