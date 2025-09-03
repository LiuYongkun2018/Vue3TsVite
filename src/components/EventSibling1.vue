<template>
  <div class="event-sibling1">
    <h5>兄弟组件1 (发送方)</h5>
    <input v-model="message" placeholder="输入消息" />
    <button @click="sendMessage">发送消息给兄弟组件2</button>
    <p>发送的消息: {{ lastSentMessage }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { eventBus } from '@/utils/eventBus'

const message = ref('')
const lastSentMessage = ref('')

const sendMessage = () => {
  if (message.value.trim()) {
    eventBus.emit('sibling-message', {
      from: 'Sibling1',
      message: message.value,
      timestamp: new Date().toLocaleTimeString()
    })
    lastSentMessage.value = message.value
    message.value = ''
  }
}
</script>

<style scoped>
.event-sibling1 {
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

input {
  display: block;
  margin: 10px 0;
  width: 100%;
}

button {
  margin: 5px 0;
}
</style>
