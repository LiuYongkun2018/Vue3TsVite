<template>
  <div class="lifecycle-child">
    <h4>生命周期子组件</h4>
    <p>从父组件接收的计数: {{ count }}</p>
    <p>子组件内部计数: {{ internalCount }}</p>
    <button @click="internalCount++">增加内部计数</button>
    <p>挂载时间: {{ mountTime }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

// Props
interface Props {
  count: number
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  childMounted: []
  childUnmounted: []
}>()

// 数据
const internalCount = ref(0)
const mountTime = ref('')

// 生命周期
onMounted(() => {
  mountTime.value = new Date().toLocaleTimeString()
  emit('childMounted')
  console.log('子组件已挂载')
})

onBeforeUnmount(() => {
  emit('childUnmounted')
  console.log('子组件即将卸载')
})
</script>

<style scoped>
.lifecycle-child {
  margin-top: 20px;
  padding: 15px;
  border: 2px dashed #67c23a;
  border-radius: 8px;
  background-color: #f0f9ff;
}

h4 {
  color: #67c23a;
  margin-bottom: 10px;
}

p {
  margin: 8px 0;
}

button {
  margin: 5px 0;
}
</style>
