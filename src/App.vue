<template>
  <div id="app">
    <header>
      <h1>Vue3 + TypeScript + Vite 学习项目</h1>
      <nav class="nav">
        <router-link to="/">首页</router-link>
        <router-link to="/reactivity">响应式系统</router-link>
        <router-link to="/composition">组合式API</router-link>
        <router-link to="/lifecycle">生命周期</router-link>
        <router-link to="/components">组件通信</router-link>
        <router-link to="/computed-watch">计算属性与监听器</router-link>
        <router-link to="/directives">指令</router-link>
        <router-link to="/pinia">状态管理(Pinia)</router-link>
        <router-link to="/typescript-basics">TS基础语法</router-link>
        <router-link to="/typescript-advanced">TS高级特性</router-link>
        <router-link to="/typescript-practice">TS实战练习</router-link>
      </nav>
    </header>

    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
// 这里可以添加全局的逻辑
</script>

<style scoped>
header {
  margin-bottom: 30px;
}

h1 {
  color: #2c3e50;
  margin-bottom: 20px;
}
</style>
