<template>
  <div class="child-component">
    <h4>子组件 (使用inject接收数据)</h4>
    <p>注入的主题: {{ injectedTheme }}</p>
    <p>注入的用户角色: {{ injectedUserRole }}</p>
    <div :class="themeClass">
      <p>这个区域会根据主题改变样式</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, computed } from 'vue'
import type { Ref } from 'vue'

// 注入父组件提供的数据
const injectedTheme = inject<Ref<'light' | 'dark'>>('theme')
const injectedUserRole = inject<Ref<'admin' | 'user' | 'guest'>>('userRole')

// 基于注入的主题计算样式类
const themeClass = computed(() => {
  return injectedTheme?.value === 'dark' ? 'dark-theme' : 'light-theme'
})
</script>

<style scoped>
.child-component {
  padding: 15px;
  border: 2px dashed #409eff;
  border-radius: 8px;
  margin-top: 15px;
}

.light-theme {
  background-color: #f0f9ff;
  color: #1e40af;
  padding: 10px;
  border-radius: 4px;
  margin-top: 10px;
}

.dark-theme {
  background-color: #1f2937;
  color: #f3f4f6;
  padding: 10px;
  border-radius: 4px;
  margin-top: 10px;
}

h4 {
  color: #409eff;
  margin-bottom: 10px;
}
</style>
