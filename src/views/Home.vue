<template>
  <div class="home">
    <div class="demo-section">
      <h2 class="demo-title">欢迎来到Vue3学习项目</h2>
      <div class="demo-content">
        <p>这个项目包含了Vue3中常用的知识点和实例demo，技术栈包括：</p>
        <ul>
          <li><strong>Vue 3</strong> - 渐进式JavaScript框架</li>
          <li><strong>TypeScript</strong> - JavaScript的超集，提供类型安全</li>
          <li><strong>Vite</strong> - 现代前端构建工具</li>
          <li><strong>Vue Router</strong> - Vue.js官方路由管理器</li>
          <li><strong>Pinia</strong> - Vue状态管理库</li>
        </ul>

        <h3>项目特色</h3>
        <div class="features">
          <div class="feature-card">
            <h4>🚀 快速开发</h4>
            <p>使用Vite构建工具，享受极速的热重载体验</p>
          </div>
          <div class="feature-card">
            <h4>💪 类型安全</h4>
            <p>TypeScript提供完整的类型检查和智能提示</p>
          </div>
          <div class="feature-card">
            <h4>🧩 组合式API</h4>
            <p>Vue3新的组合式API，更好的逻辑复用和组织</p>
          </div>
          <div class="feature-card">
            <h4>📦 现代化</h4>
            <p>使用最新的前端技术栈和最佳实践</p>
          </div>
        </div>

        <h3>学习内容</h3>
        <p>点击顶部导航栏可以查看不同的Vue3知识点demo：</p>
        <ol>
          <li><strong>响应式系统</strong> - ref、reactive、toRefs等响应式API</li>
          <li><strong>组合式API</strong> - setup函数和组合式API的使用</li>
          <li><strong>生命周期</strong> - Vue3生命周期钩子函数</li>
          <li><strong>组件通信</strong> - props、emit、provide/inject等</li>
          <li><strong>计算属性与监听器</strong> - computed、watch、watchEffect</li>
          <li><strong>指令</strong> - 内置指令和自定义指令</li>
          <li><strong>状态管理</strong> - Pinia状态管理实例</li>
        </ol>
      </div>
    </div>

    <div class="demo-section">
      <h2 class="demo-title">快速开始</h2>
      <div class="demo-content">
        <p>当前时间：{{ currentTime }}</p>
        <p>计数器：{{ count }}</p>
        <button @click="increment">增加</button>
        <button @click="reset">重置</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// 响应式数据
const count = ref(0)
const currentTime = ref('')

// 定时器ID
let timer: number | null = null

// 方法
const increment = () => {
  count.value++
}

const reset = () => {
  count.value = 0
}

const updateTime = () => {
  currentTime.value = new Date().toLocaleString()
}

// 生命周期
onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style scoped>
.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin: 20px 0;
}

.feature-card {
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: white;
  text-align: center;
}

.feature-card h4 {
  margin-bottom: 10px;
  color: #409eff;
}

.feature-card p {
  color: #666;
  font-size: 14px;
}

ul, ol {
  text-align: left;
  margin: 15px 0;
  padding-left: 30px;
}

li {
  margin-bottom: 8px;
}

h3 {
  color: #2c3e50;
  margin: 25px 0 15px 0;
}
</style>
