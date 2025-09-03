<template>
  <div class="pinia-component2">
    <h5>Pinia组件2</h5>
    <p>双倍计数: {{ counterStore.doubleCount }}</p>
    <p>用户信息: {{ userStore.userInfo }}</p>
    <div>
      <button @click="counterStore.decrement()">减少计数</button>
      <button @click="userStore.incrementAge()">年龄+1</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore, useUserStore } from '@/stores'

const counterStore = useCounterStore()
const userStore = useUserStore()
</script>

<style scoped>
.pinia-component2 {
  flex: 1;
  padding: 15px;
  border: 2px solid #67c23a;
  border-radius: 8px;
  background-color: #f0f9ff;
}

h5 {
  color: #67c23a;
  margin-bottom: 10px;
}

button {
  margin: 5px;
}
</style>
