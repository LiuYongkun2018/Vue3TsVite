<template>
  <div class="lifecycle-demo">
    <div class="demo-section">
      <h2 class="demo-title">生命周期钩子 Demo</h2>
      
      <div class="demo-content">
        <h3>1. 组件生命周期状态</h3>
        <div class="lifecycle-status">
          <div v-for="(status, hook) in lifecycleStatus" :key="hook" class="status-item">
            <span class="hook-name">{{ hook }}:</span>
            <span :class="['status', status ? 'executed' : 'pending']">
              {{ status ? '已执行' : '未执行' }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <div class="demo-content">
        <h3>2. 生命周期日志</h3>
        <div class="log-container">
          <div v-for="(log, index) in logs" :key="index" class="log-item">
            <span class="timestamp">{{ log.timestamp }}</span>
            <span class="hook">{{ log.hook }}</span>
            <span class="message">{{ log.message }}</span>
          </div>
        </div>
        <button @click="clearLogs">清除日志</button>
      </div>
    </div>

    <div class="demo-section">
      <div class="demo-content">
        <h3>3. 组件动态挂载/卸载</h3>
        <p>计数器: {{ count }}</p>
        <button @click="increment">增加计数</button>
        <br>
        <button @click="toggleChildComponent">
          {{ showChild ? '卸载' : '挂载' }}子组件
        </button>
        
        <!-- 动态子组件 -->
        <LifecycleChild v-if="showChild" :count="count" @child-mounted="onChildMounted" @child-unmounted="onChildUnmounted" />
      </div>
    </div>

    <div class="demo-section">
      <div class="demo-content">
        <h3>4. 响应式数据更新</h3>
        <p>响应式数据: {{ reactiveData.value }}</p>
        <p>更新次数: {{ updateCount }}</p>
        <button @click="updateReactiveData">更新响应式数据</button>
      </div>
    </div>

    <div class="demo-section">
      <div class="demo-content">
        <h3>5. 异步操作和清理</h3>
        <p>定时器状态: {{ timerRunning ? '运行中' : '已停止' }}</p>
        <p>定时器值: {{ timerValue }}</p>
        <button @click="startTimer">开始定时器</button>
        <button @click="stopTimer">停止定时器</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  ref, 
  reactive,
  onMounted, 
  onUpdated, 
  onUnmounted,
  onBeforeMount,
  onBeforeUpdate,
  onBeforeUnmount,
  watch,
  nextTick
} from 'vue'
import LifecycleChild from '@/components/LifecycleChild.vue'

// 生命周期状态跟踪
const lifecycleStatus = reactive({
  'onBeforeMount': false,
  'onMounted': false,
  'onBeforeUpdate': false,
  'onUpdated': false,
  'onBeforeUnmount': false,
  'onUnmounted': false
})

// 日志系统
interface LifecycleLog {
  timestamp: string
  hook: string
  message: string
}

const logs = ref<LifecycleLog[]>([])

const addLog = (hook: string, message: string) => {
  const now = new Date()
  logs.value.push({
    timestamp: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`,
    hook,
    message
  })
}

const clearLogs = () => {
  logs.value = []
}

// 响应式数据
const count = ref(0)
const reactiveData = reactive({ value: 0 })
const updateCount = ref(0)
const showChild = ref(false)

// 定时器相关
const timerRunning = ref(false)
const timerValue = ref(0)
let timer: number | null = null

// 方法
const increment = () => {
  count.value++
}

const updateReactiveData = () => {
  reactiveData.value = Math.floor(Math.random() * 100)
}

const toggleChildComponent = () => {
  showChild.value = !showChild.value
}

const startTimer = () => {
  if (!timerRunning.value) {
    timerRunning.value = true
    timer = setInterval(() => {
      timerValue.value++
    }, 1000)
  }
}

const stopTimer = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
    timerRunning.value = false
  }
}

const onChildMounted = () => {
  addLog('子组件', '子组件已挂载')
}

const onChildUnmounted = () => {
  addLog('子组件', '子组件已卸载')
}

// 生命周期钩子
onBeforeMount(() => {
  lifecycleStatus.onBeforeMount = true
  addLog('onBeforeMount', '组件挂载之前 - DOM还未创建')
})

onMounted(() => {
  lifecycleStatus.onMounted = true
  addLog('onMounted', '组件已挂载 - DOM已创建，可以访问DOM元素')
  
  // 在mounted中可以安全地进行DOM操作和异步请求
  nextTick(() => {
    addLog('nextTick', '在DOM更新后执行')
  })
})

onBeforeUpdate(() => {
  lifecycleStatus.onBeforeUpdate = true
  addLog('onBeforeUpdate', '组件更新之前 - 响应式数据已变化，DOM还未更新')
})

onUpdated(() => {
  lifecycleStatus.onUpdated = true
  updateCount.value++
  addLog('onUpdated', `组件已更新 - DOM已重新渲染 (第${updateCount.value}次更新)`)
})

onBeforeUnmount(() => {
  lifecycleStatus.onBeforeUnmount = true
  addLog('onBeforeUnmount', '组件卸载之前 - 组件实例仍然完全可用')
})

onUnmounted(() => {
  lifecycleStatus.onUnmounted = true
  addLog('onUnmounted', '组件已卸载 - 清理工作完成')
  
  // 清理定时器
  stopTimer()
})

// 监听响应式数据变化
watch(
  () => reactiveData.value,
  (newValue, oldValue) => {
    addLog('watch', `响应式数据从 ${oldValue} 变更为 ${newValue}`)
  }
)

watch(
  count,
  (newValue, oldValue) => {
    addLog('watch', `计数器从 ${oldValue} 变更为 ${newValue}`)
  }
)
</script>

<style scoped>
h3 {
  color: #409eff;
  margin-bottom: 15px;
}

.lifecycle-status {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
  margin: 15px 0;
}

.status-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #f9f9f9;
}

.hook-name {
  font-weight: bold;
  color: #2c3e50;
}

.status {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
}

.status.executed {
  background-color: #67c23a;
  color: white;
}

.status.pending {
  background-color: #e6a23c;
  color: white;
}

.log-container {
  max-height: 300px;
  overflow-y: auto;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #f8f9fa;
  padding: 10px;
  margin: 15px 0;
}

.log-item {
  display: flex;
  gap: 10px;
  padding: 5px 0;
  border-bottom: 1px solid #e0e0e0;
  font-family: 'Courier New', monospace;
  font-size: 12px;
}

.log-item:last-child {
  border-bottom: none;
}

.timestamp {
  color: #666;
  min-width: 60px;
}

.hook {
  color: #409eff;
  font-weight: bold;
  min-width: 120px;
}

.message {
  color: #2c3e50;
  flex: 1;
}

button {
  margin: 5px;
}
</style>
