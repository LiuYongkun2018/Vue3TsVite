<template>
  <div class="props-emits-child">
    <h5>子组件</h5>
    <p>接收到的消息: {{ message }}</p>
    <p>接收到的计数: {{ count }}</p>
    <input v-model="childMessage" placeholder="输入消息发送给父组件" />
    <button @click="sendMessage">发送消息</button>
    <button @click="incrementCount">增加计数</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Props
interface Props {
  message: string
  count: number
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  updateMessage: [message: string]
  increment: []
}>()

// 数据
const childMessage = ref('')

// 方法
const sendMessage = () => {
  emit('updateMessage', childMessage.value)
  childMessage.value = ''
}

const incrementCount = () => {
  emit('increment')
}
</script>

<style scoped>
.props-emits-child {
  padding: 15px;
  border: 2px dashed #409eff;
  border-radius: 8px;
  margin-top: 15px;
  background-color: #f0f9ff;
}

h5 {
  color: #409eff;
  margin-bottom: 10px;
}

button {
  margin: 5px;
}

input {
  margin: 5px;
  display: block;
  margin-bottom: 10px;
}
</style>
