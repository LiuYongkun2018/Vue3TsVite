<template>
  <div class="provide-inject-child">
    <h6>孙子组件 (Child) - 使用inject</h6>
    <p>注入的主题: {{ theme }}</p>
    <p>注入的用户: {{ user?.name }} ({{ user?.role }})</p>
    <div :class="['theme-demo', themeClass]">
      <p>这个区域会根据注入的主题变化</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, computed } from 'vue'
import type { Ref } from 'vue'

// 注入数据
const theme = inject<Ref<'light' | 'dark'>>('theme')
const user = inject<Ref<{name: string, role: string}>>('user')

// 计算样式类
const themeClass = computed(() => {
  return theme?.value === 'dark' ? 'dark' : 'light'
})
</script>

<style scoped>
.provide-inject-child {
  padding: 15px;
  border: 2px dashed #e6a23c;
  border-radius: 8px;
  margin: 15px 0;
  background-color: #fff7ed;
}

h6 {
  color: #e6a23c;
  margin-bottom: 10px;
}

.theme-demo {
  padding: 10px;
  border-radius: 4px;
  margin-top: 10px;
  transition: all 0.3s;
}

.theme-demo.light {
  background-color: #ffffff;
  color: #2c3e50;
  border: 1px solid #e0e0e0;
}

.theme-demo.dark {
  background-color: #2c3e50;
  color: #ffffff;
  border: 1px solid #4a5568;
}
</style>
