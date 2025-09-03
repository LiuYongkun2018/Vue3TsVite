<template>
  <div class="event-sibling2">
    <h5>兄弟组件2 (接收方)</h5>
    <p>接收到的消息:</p>
    <div v-if="receivedMessages.length > 0" class="messages">
      <div v-for="(msg, index) in receivedMessages" :key="index" class="message-item">
        <strong>{{ msg.from }}:</strong> {{ msg.message }} 
        <small>({{ msg.timestamp }})</small>
      </div>
    </div>
    <p v-else class="no-messages">暂无消息</p>
    <button @click="clearMessages">清除消息</button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { eventBus } from '@/utils/eventBus'

interface Message {
  from: string
  message: string
  timestamp: string
}

const receivedMessages = ref<Message[]>([])

const clearMessages = () => {
  receivedMessages.value = []
}

const handleMessage = (data: Message) => {
  receivedMessages.value.push(data)
}

onMounted(() => {
  eventBus.on('sibling-message', handleMessage)
})

onUnmounted(() => {
  eventBus.off('sibling-message', handleMessage)
})
</script>

<style scoped>
.event-sibling2 {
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

.messages {
  max-height: 150px;
  overflow-y: auto;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 10px;
  margin: 10px 0;
}

.message-item {
  padding: 5px 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: 14px;
}

.message-item:last-child {
  border-bottom: none;
}

.message-item small {
  color: #666;
}

.no-messages {
  color: #999;
  font-style: italic;
}

button {
  margin: 5px 0;
}
</style>
