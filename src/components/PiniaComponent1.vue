<template>
  <div class="pinia-component1">
    <h5>Pinia组件1</h5>
    <p>计数器值: {{ counterStore.count }}</p>
    <p>用户姓名: {{ userStore.name }}</p>
    <div>
      <button @click="counterStore.increment()">增加计数</button>
      <button @click="updateUserName">随机更新用户名</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore, useUserStore } from '@/stores'

const counterStore = useCounterStore()
const userStore = useUserStore()

const updateUserName = () => {
  const names = ['张三', '李四', '王五', '赵六', '钱七']
  const randomName = names[Math.floor(Math.random() * names.length)]
  userStore.name = randomName
}
</script>

<style scoped>
.pinia-component1 {
  flex: 1;
  padding: 15px;
  border: 2px solid #409eff;
  border-radius: 8px;
  background-color: #ecf5ff;
}

h5 {
  color: #409eff;
  margin-bottom: 10px;
}

button {
  margin: 5px;
}
</style>
