<template>
  <div class="user-list">
    <h4>用户列表 (作用域插槽示例)</h4>
    <div v-for="(user, index) in users" :key="user.id" class="user-item">
      <slot name="user" :user="user" :index="index">
        <!-- 默认插槽内容 -->
        <div class="default-user-item">
          <span>{{ user.name }}</span>
          <small>({{ user.role }})</small>
        </div>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface User {
  id: number
  name: string
  role: string
  email: string
}

const users = ref<User[]>([
  { id: 1, name: '张三', role: '管理员', email: 'zhangsan@example.com' },
  { id: 2, name: '李四', role: '用户', email: 'lisi@example.com' },
  { id: 3, name: '王五', role: '访客', email: 'wangwu@example.com' }
])
</script>

<style scoped>
.user-list {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
}

h4 {
  color: #666;
  margin-bottom: 15px;
}

.user-item {
  margin-bottom: 10px;
}

.default-user-item {
  padding: 8px 12px;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.default-user-item small {
  color: #666;
}
</style>
