<template>
  <div class="composition-demo">
    <div class="demo-section">
      <h2 class="demo-title">组合式API Demo</h2>
      
      <!-- setup函数基础 -->
      <div class="demo-content">
        <h3>1. setup函数基础</h3>
        <p>计数器: {{ count }}</p>
        <p>双倍计数: {{ doubleCount }}</p>
        <button @click="increment">增加</button>
        <button @click="decrement">减少</button>
        <button @click="reset">重置</button>
      </div>
    </div>

    <div class="demo-section">
      <!-- 自定义组合函数 -->
      <div class="demo-content">
        <h3>2. 自定义组合函数 (Composables)</h3>
        
        <div style="margin-bottom: 20px;">
          <h4>鼠标位置跟踪:</h4>
          <p>X: {{ mouseX }}, Y: {{ mouseY }}</p>
        </div>

        <div style="margin-bottom: 20px;">
          <h4>计时器:</h4>
          <p>运行时间: {{ formatTime(elapsedTime) }}</p>
          <button @click="startTimer">开始</button>
          <button @click="stopTimer">停止</button>
          <button @click="resetTimer">重置</button>
        </div>

        <div style="margin-bottom: 20px;">
          <h4>本地存储:</h4>
          <p>存储的名称: {{ storedName || '未设置' }}</p>
          <input v-model="nameInput" placeholder="输入名称" />
          <button @click="saveName">保存到本地存储</button>
          <button @click="clearName">清除</button>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 依赖注入 -->
      <div class="demo-content">
        <h3>3. 依赖注入 (provide/inject)</h3>
        <p>主题: {{ theme }}</p>
        <p>用户角色: {{ userRole }}</p>
        <button @click="toggleTheme">切换主题</button>
        <select v-model="userRole">
          <option value="admin">管理员</option>
          <option value="user">普通用户</option>
          <option value="guest">访客</option>
        </select>
        
        <!-- 子组件会注入这些值 -->
        <ChildComponent />
      </div>
    </div>

    <div class="demo-section">
      <!-- 响应式变换 -->
      <div class="demo-content">
        <h3>4. 响应式变换和工具函数</h3>
        
        <div style="margin-bottom: 20px;">
          <h4>自动解包 (unref):</h4>
          <p>原始值: {{ rawValue }}</p>
          <p>可能是ref的值: {{ unrefValue }}</p>
          <button @click="toggleValueType">切换值类型</button>
        </div>

        <div style="margin-bottom: 20px;">
          <h4>转换为ref (toRef):</h4>
          <p>对象: {{ JSON.stringify(person) }}</p>
          <p>单独的name ref: {{ personName }}</p>
          <input v-model="personName" placeholder="修改姓名" />
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 异步组合函数 -->
      <div class="demo-content">
        <h3>5. 异步数据处理</h3>
        <div>
          <p>状态: {{ loading ? '加载中...' : '加载完成' }}</p>
          <p>数据: {{ data ? JSON.stringify(data) : '无数据' }}</p>
          <p v-if="error" style="color: red;">错误: {{ error }}</p>
          <button @click="fetchData">获取数据</button>
          <button @click="clearData">清除数据</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, provide, unref, toRef, reactive } from 'vue'
import { useMouse, useTimer, useLocalStorage, useAsyncData } from '@/composables'
import ChildComponent from '@/components/ChildComponent.vue'

// 基础计数器
const count = ref(0)
const doubleCount = computed(() => count.value * 2)

const increment = () => count.value++
const decrement = () => count.value--
const reset = () => count.value = 0

// 使用自定义组合函数
const { x: mouseX, y: mouseY } = useMouse()
const { elapsedTime, start: startTimer, stop: stopTimer, reset: resetTimer } = useTimer()

// 本地存储
const nameInput = ref('')
const { value: storedName, setValue: setStoredName, clear: clearStoredName } = useLocalStorage('userName', '')

const saveName = () => {
  setStoredName(nameInput.value)
  nameInput.value = ''
}

const clearName = () => {
  clearStoredName()
}

// 依赖注入
const theme = ref<'light' | 'dark'>('light')
const userRole = ref<'admin' | 'user' | 'guest'>('user')

provide('theme', theme)
provide('userRole', userRole)

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

// 响应式变换示例
const rawValue = ref(42)
const isRef = ref(true)
const unrefValue = computed(() => {
  const maybeRef = isRef.value ? rawValue : rawValue.value
  return unref(maybeRef)
})

const toggleValueType = () => {
  isRef.value = !isRef.value
}

// toRef 示例
const person = reactive({
  name: '王五',
  age: 30
})

const personName = toRef(person, 'name')

// 异步数据
const { data, loading, error, execute: fetchData, clear: clearData } = useAsyncData()

// 格式化时间
const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}
</script>

<style scoped>
h3 {
  color: #409eff;
  margin-bottom: 15px;
}

h4 {
  color: #666;
  margin-bottom: 10px;
}

.demo-content > div {
  margin: 15px 0;
}

input, select {
  margin: 5px;
}

button {
  margin: 5px;
}
</style>
