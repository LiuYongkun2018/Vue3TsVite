<template>
  <div class="ref-expose-child">
    <h5>RefExpose 子组件</h5>
    <p>内部计数: {{ count }}</p>
    <p>内部消息: {{ message }}</p>
    <button @click="increment">内部增加</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 内部数据
const count = ref(0)
const message = ref('子组件初始消息')

// 内部方法
const increment = () => {
  count.value++
}

const setMessage = (newMessage: string) => {
  message.value = newMessage
}

const getData = () => {
  return {
    count: count.value,
    message: message.value,
    timestamp: new Date().toISOString()
  }
}

const doSomething = () => {
  message.value = `父组件调用时间: ${new Date().toLocaleTimeString()}`
  count.value += 10
}

// 暴露给父组件的方法和数据
defineExpose({
  doSomething,
  getData,
  setMessage,
  count,
  message
})
</script>

<style scoped>
.ref-expose-child {
  padding: 15px;
  border: 2px dashed #f56565;
  border-radius: 8px;
  margin: 15px 0;
  background-color: #fed7d7;
}

h5 {
  color: #f56565;
  margin-bottom: 10px;
}

button {
  margin: 5px;
}
</style>
